import "pixi.js/unsafe-eval";
import {
  Application,
  Container,
  Sprite,
  TilingSprite,
  type Ticker,
} from "pixi.js";
import { InputController, type MoveVector } from "./InputController";
import { ObjectPool } from "./ObjectPool";
import { SpatialGrid } from "./SpatialGrid";
import { type GameTextures, createGameTextures } from "./TextureFactory";
import { ENEMIES } from "./data/enemies";
import {
  GAME_CONFIG,
  type BossHudState,
  type EnemyId,
  type GamePhase,
  type OwnedPassiveState,
  type OwnedWeaponState,
  type UpgradeOption,
  type WeaponId,
} from "./data/types";
import { getWaveSegment } from "./data/waves";
import { WEAPONS, getWeaponStats } from "./data/weapons";

export interface GameEngineCallbacks {
  getPhase: () => GamePhase;
  getWeapons: () => ReadonlyArray<OwnedWeaponState>;
  getPassives: () => ReadonlyArray<OwnedPassiveState>;
  onSecondChange: (sec: number) => void;
  onVitalsChange: (hp: number, maxHp: number) => void;
  onExpChange: (exp: number, nextLevelExp: number, level: number) => void;
  onKillsChange: (kills: number) => void;
  onBossChange: (boss: BossHudState | null) => void;
  onLevelUp: () => void;
  onChestPickup: () => UpgradeOption;
  onClear: (reason: "boss" | "time") => void;
  onGameOver: () => void;
  onBanner: (message: string) => void;
  onTogglePause: () => void;
}

interface EnemyEntity {
  sprite: Sprite;
  id: EnemyId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  knockX: number;
  knockY: number;
  radius: number;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  exp: number;
  flashTimer: number;
  attackTimer: number;
  orbitSign: number;
  phaseTimer: number;
  chargeDirX: number;
  chargeDirY: number;
  isCharging: boolean;
  isBoss: boolean;
  dropsChest: boolean;
  triggersClear: boolean;
}

type ProjectileKind = "rocket" | "renkon" | "firework";

interface ProjectileEntity {
  sprite: Sprite;
  kind: ProjectileKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  pierce: number;
  life: number;
  explosionRadius: number;
  hitIds: number[];
}

interface EnemyBulletEntity {
  sprite: Sprite;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  life: number;
}

type ZoneKind = "fire" | "whip" | "splash" | "explosion";

interface ZoneEntity {
  sprite: Sprite;
  kind: ZoneKind;
  x: number;
  y: number;
  radius: number;
  halfW: number;
  halfH: number;
  damage: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  tickInterval: number;
  knockback: number;
  didDamageOnce: boolean;
}

interface PickupEntity {
  sprite: Sprite;
  kind: "hoshiimo" | "chest";
  x: number;
  y: number;
  value: number;
  magnetized: boolean;
  bobPhase: number;
}

interface DragonEntity {
  sprite: Sprite;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  life: number;
  hitCooldown: number;
  turnTimer: number;
}

interface ParticleEntity {
  sprite: Sprite;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  scaleStart: number;
}

interface ComputedPassives {
  enemySpeedMult: number;
  damageMult: number;
  maxHpMult: number;
  hpRegen: number;
  moveSpeedMult: number;
  cooldownMult: number;
  armor: number;
  expMult: number;
}

export class GameEngine {
  private app: Application | null = null;
  private textures: GameTextures | null = null;
  private input: InputController | null = null;
  private readonly callbacks: GameEngineCallbacks;

  private ground!: TilingSprite;
  private worldContainer!: Container;
  private zoneLayer!: Container;
  private pickupLayer!: Container;
  private enemyLayer!: Container;
  private playerLayer!: Container;
  private bulletLayer!: Container;
  private fxLayer!: Container;
  private joystickLayer!: Container;

  private playerShadow!: Sprite;
  private playerSprite!: Sprite;
  private inroAuraSprite!: Sprite;
  private joystickBase!: Sprite;
  private joystickKnob!: Sprite;

  private enemyPool!: ObjectPool<EnemyEntity>;
  private projPool!: ObjectPool<ProjectileEntity>;
  private enemyBulletPool!: ObjectPool<EnemyBulletEntity>;
  private zonePool!: ObjectPool<ZoneEntity>;
  private pickupPool!: ObjectPool<PickupEntity>;
  private dragonPool!: ObjectPool<DragonEntity>;
  private particlePool!: ObjectPool<ParticleEntity>;

  private readonly enemyGrid = new SpatialGrid(GAME_CONFIG.GRID_CELL_SIZE, 512);
  private readonly queryBuf: number[] = [];
  private readonly moveVec: MoveVector = { x: 0, y: 0 };

  private enemySerialMap: WeakMap<EnemyEntity, number> = new WeakMap();
  private nextEnemySerial = 1;

  // Pure simulation state (never Vue reactive)
  private playerX = 0;
  private playerY = 0;
  private playerFacing = 1;
  private playerHp: number = GAME_CONFIG.PLAYER_BASE_HP;
  private playerMaxHp: number = GAME_CONFIG.PLAYER_BASE_HP;
  private playerInvincible = 0;
  private playerFlash = 0;
  private walkAnimTime = 0;
  private level = 1;
  private exp = 0;
  private nextLevelExp = 30;
  private kills = 0;
  private elapsedSec = 0;
  private lastReportedSecond = -1;
  private spawnTimer = 0.4;
  private midBossSpawned = false;
  private finalBossSpawned = false;
  private weaponCooldowns: Record<WeaponId, number> = {
    weapon_1: 0.25,
    weapon_2: 0.4,
    weapon_3: 0.3,
    weapon_4: 0.2,
    weapon_5: 0.35,
    weapon_6: 0.4,
    weapon_7: 0.5,
    weapon_8: 1.2,
  };
  private passives: ComputedPassives = {
    enemySpeedMult: 1,
    damageMult: 1,
    maxHpMult: 1,
    hpRegen: 0,
    moveSpeedMult: 1,
    cooldownMult: 1,
    armor: 0,
    expMult: 1,
  };
  private pendingLevelUps = 0;
  private screenShake = 0;
  private viewW = 800;
  private viewH = 540;
  private destroyed = false;

  private readonly onTick = (ticker: Ticker) => {
    if (this.destroyed || !this.app) return;

    this.viewW = this.app.screen.width;
    this.viewH = this.app.screen.height;

    const phase = this.callbacks.getPhase();
    if (phase !== "playing") {
      this.updateJoystickVisual(false);
      this.syncCameraAndGround();
      return;
    }

    // Cap delta time at 50ms to prevent tunneling/warping on tab switch
    const dt = Math.min(ticker.deltaMS, GAME_CONFIG.MAX_DELTA_MS) / 1000;
    this.step(dt);
  };

  constructor(callbacks: GameEngineCallbacks) {
    this.callbacks = callbacks;
  }

  public async init(container: HTMLElement): Promise<void> {
    const app = new Application();
    await app.init({
      resizeTo: container,
      backgroundColor: 0x324027,
      antialias: false,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
    });

    if (this.destroyed) {
      app.destroy(true, { children: true });
      return;
    }

    this.app = app;
    this.viewW = app.screen.width;
    this.viewH = app.screen.height;
    container.appendChild(app.canvas);
    app.canvas.style.display = "block";
    app.canvas.style.width = "100%";
    app.canvas.style.height = "100%";

    const textures = await createGameTextures(app.renderer);
    if (this.destroyed) {
      for (const tex of textures.allGenerated) {
        tex.destroy(true);
      }
      app.destroy(true, { children: true });
      this.app = null;
      return;
    }
    this.textures = textures;

    // Ground infinite tiling background
    this.ground = new TilingSprite({
      texture: textures.ground,
      width: this.viewW,
      height: this.viewH,
    });
    app.stage.addChild(this.ground);

    // Layered world container
    this.worldContainer = new Container();
    this.zoneLayer = new Container();
    this.pickupLayer = new Container();
    this.enemyLayer = new Container();
    this.playerLayer = new Container();
    this.bulletLayer = new Container();
    this.fxLayer = new Container();
    this.worldContainer.addChild(
      this.zoneLayer,
      this.pickupLayer,
      this.enemyLayer,
      this.playerLayer,
      this.bulletLayer,
      this.fxLayer,
    );
    app.stage.addChild(this.worldContainer);

    // Persistent player aura (weapon_4)
    this.inroAuraSprite = new Sprite(textures.ringGold);
    this.inroAuraSprite.anchor.set(0.5);
    this.inroAuraSprite.visible = false;
    this.zoneLayer.addChild(this.inroAuraSprite);

    // Player sprites
    this.playerShadow = new Sprite(textures.shadow);
    this.playerShadow.anchor.set(0.5);
    this.playerShadow.scale.set(1.25, 0.72);
    this.playerSprite = new Sprite(textures.player);
    this.playerSprite.anchor.set(0.5);
    this.fitPlayerSprite(48);
    this.playerLayer.addChild(this.playerShadow, this.playerSprite);

    // Virtual joystick overlay sprites
    this.joystickLayer = new Container();
    this.joystickBase = new Sprite(textures.ringGold);
    this.joystickBase.anchor.set(0.5);
    this.joystickBase.width = 96;
    this.joystickBase.height = 96;
    this.joystickBase.alpha = 0.65;
    this.joystickBase.visible = false;
    this.joystickKnob = new Sprite(textures.circleWhite);
    this.joystickKnob.anchor.set(0.5);
    this.joystickKnob.width = 36;
    this.joystickKnob.height = 36;
    this.joystickKnob.alpha = 0.8;
    this.joystickKnob.visible = false;
    this.joystickLayer.addChild(this.joystickBase, this.joystickKnob);
    app.stage.addChild(this.joystickLayer);

    this.initPools(textures);

    this.input = new InputController(container, () => {
      const p = this.callbacks.getPhase();
      if (p === "playing" || p === "paused") {
        this.callbacks.onTogglePause();
      }
    });

    this.syncCameraAndGround();
    app.ticker.add(this.onTick);
  }

  private fitPlayerSprite(targetSize: number): void {
    const tex = this.playerSprite.texture;
    const maxDim = Math.max(tex.width, tex.height, 1);
    const scale = targetSize / maxDim;
    this.playerSprite.scale.set(scale);
  }

  private initPools(textures: GameTextures): void {
    this.enemyPool = new ObjectPool<EnemyEntity>(
      260,
      () => {
        const sprite = new Sprite(textures.enemies.enemy_1);
        sprite.anchor.set(0.5);
        this.enemyLayer.addChild(sprite);
        return {
          sprite,
          id: "enemy_1",
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          knockX: 0,
          knockY: 0,
          radius: 12,
          hp: 20,
          maxHp: 20,
          speed: 60,
          damage: 5,
          exp: 10,
          flashTimer: 0,
          attackTimer: 1.5,
          orbitSign: 1,
          phaseTimer: 0,
          chargeDirX: 1,
          chargeDirY: 0,
          isCharging: false,
          isBoss: false,
          dropsChest: false,
          triggersClear: false,
        };
      },
      (e) => {
        e.sprite.visible = true;
        e.sprite.tint = 0xffffff;
        e.sprite.rotation = 0;
        e.sprite.scale.set(1);
        e.flashTimer = 0;
        e.knockX = 0;
        e.knockY = 0;
        e.vx = 0;
        e.vy = 0;
        e.attackTimer = 1.6;
        e.phaseTimer = 0;
        e.isCharging = false;
        this.enemySerialMap.set(e, this.nextEnemySerial++);
      },
      (e) => {
        e.sprite.visible = false;
      },
    );

    this.projPool = new ObjectPool<ProjectileEntity>(
      220,
      () => {
        const sprite = new Sprite(textures.weapons.weapon_1);
        sprite.anchor.set(0.5);
        this.bulletLayer.addChild(sprite);
        return {
          sprite,
          kind: "rocket",
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          radius: 10,
          damage: 20,
          pierce: 1,
          life: 1,
          explosionRadius: 0,
          hitIds: [],
        };
      },
      (p) => {
        p.sprite.visible = true;
        p.sprite.rotation = 0;
        p.sprite.tint = 0xffffff;
        p.explosionRadius = 0;
        p.hitIds.length = 0;
      },
      (p) => {
        p.sprite.visible = false;
      },
    );

    this.enemyBulletPool = new ObjectPool<EnemyBulletEntity>(
      180,
      () => {
        const sprite = new Sprite(textures.enemyBullet);
        sprite.anchor.set(0.5);
        this.bulletLayer.addChild(sprite);
        return {
          sprite,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          radius: 8,
          damage: 12,
          life: 4,
        };
      },
      (b) => {
        b.sprite.visible = true;
      },
      (b) => {
        b.sprite.visible = false;
      },
    );

    this.zonePool = new ObjectPool<ZoneEntity>(
      80,
      () => {
        const sprite = new Sprite(textures.ringFire);
        sprite.anchor.set(0.5);
        this.zoneLayer.addChild(sprite);
        return {
          sprite,
          kind: "fire",
          x: 0,
          y: 0,
          radius: 48,
          halfW: 48,
          halfH: 16,
          damage: 10,
          life: 1,
          maxLife: 1,
          tickTimer: 0,
          tickInterval: 0.45,
          knockback: 0,
          didDamageOnce: false,
        };
      },
      (z) => {
        z.sprite.visible = true;
        z.sprite.alpha = 1;
        z.sprite.rotation = 0;
        z.sprite.tint = 0xffffff;
        z.tickTimer = 0;
        z.knockback = 0;
        z.didDamageOnce = false;
      },
      (z) => {
        z.sprite.visible = false;
      },
    );

    this.pickupPool = new ObjectPool<PickupEntity>(
      320,
      () => {
        const sprite = new Sprite(textures.hoshiimo);
        sprite.anchor.set(0.5);
        this.pickupLayer.addChild(sprite);
        return {
          sprite,
          kind: "hoshiimo",
          x: 0,
          y: 0,
          value: 10,
          magnetized: false,
          bobPhase: 0,
        };
      },
      (p) => {
        p.sprite.visible = true;
        p.magnetized = false;
        p.bobPhase = Math.random() * Math.PI * 2;
      },
      (p) => {
        p.sprite.visible = false;
      },
    );

    this.dragonPool = new ObjectPool<DragonEntity>(
      4,
      () => {
        const sprite = new Sprite(textures.weapons.weapon_8);
        sprite.anchor.set(0.5);
        this.fxLayer.addChild(sprite);
        return {
          sprite,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          radius: 34,
          damage: 34,
          life: 4,
          hitCooldown: 0,
          turnTimer: 0.8,
        };
      },
      (d) => {
        d.sprite.visible = true;
        d.sprite.scale.set(1.05);
        d.hitCooldown = 0;
        d.turnTimer = 0.65;
      },
      (d) => {
        d.sprite.visible = false;
      },
    );

    this.particlePool = new ObjectPool<ParticleEntity>(
      140,
      () => {
        const sprite = new Sprite(textures.circleWhite);
        sprite.anchor.set(0.5);
        this.fxLayer.addChild(sprite);
        return {
          sprite,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          life: 0.3,
          maxLife: 0.3,
          scaleStart: 0.4,
        };
      },
      (pt) => {
        pt.sprite.visible = true;
        pt.sprite.alpha = 1;
      },
      (pt) => {
        pt.sprite.visible = false;
      },
    );
  }

  public resetRun(): void {
    if (!this.app) return;
    this.enemyPool.releaseAll();
    this.projPool.releaseAll();
    this.enemyBulletPool.releaseAll();
    this.zonePool.releaseAll();
    this.pickupPool.releaseAll();
    this.dragonPool.releaseAll();
    this.particlePool.releaseAll();
    this.enemyGrid.clear();

    this.playerX = 0;
    this.playerY = 0;
    this.playerFacing = 1;
    this.playerHp = GAME_CONFIG.PLAYER_BASE_HP;
    this.playerMaxHp = GAME_CONFIG.PLAYER_BASE_HP;
    this.playerInvincible = 0;
    this.playerFlash = 0;
    this.level = 1;
    this.exp = 0;
    this.nextLevelExp = 30;
    this.kills = 0;
    this.elapsedSec = 0;
    this.lastReportedSecond = 0;
    this.spawnTimer = 0.35;
    this.midBossSpawned = false;
    this.finalBossSpawned = false;
    this.pendingLevelUps = 0;
    this.screenShake = 0;
    this.inroAuraSprite.visible = false;

    this.weaponCooldowns = {
      weapon_1: 0.15,
      weapon_2: 0.25,
      weapon_3: 0.2,
      weapon_4: 0.15,
      weapon_5: 0.2,
      weapon_6: 0.25,
      weapon_7: 0.35,
      weapon_8: 0.6,
    };

    this.recomputePassives(false);
    this.callbacks.onSecondChange(0);
    this.callbacks.onVitalsChange(this.playerHp, this.playerMaxHp);
    this.callbacks.onExpChange(this.exp, this.nextLevelExp, this.level);
    this.callbacks.onKillsChange(0);
    this.callbacks.onBossChange(null);

    // Spawn a welcoming small ring of early enemies so action starts right away
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.3;
      this.spawnEnemyAt("enemy_1", Math.cos(ang) * 260, Math.sin(ang) * 210);
    }
    this.syncCameraAndGround();
  }

  public onUpgradeApplied(option: UpgradeOption): void {
    if (option.kind === "heal") {
      this.playerHp = Math.min(
        this.playerMaxHp,
        this.playerHp + GAME_CONFIG.HEAL_FALLBACK_AMOUNT,
      );
      this.callbacks.onVitalsChange(this.playerHp, this.playerMaxHp);
    } else if (option.kind === "passive") {
      const healDelta = option.id === "passive_3";
      this.recomputePassives(healDelta);
    } else if (option.kind === "weapon") {
      const wid = option.id as WeaponId;
      if (option.isNew) {
        this.weaponCooldowns[wid] = Math.min(this.weaponCooldowns[wid], 0.15);
      }
    }
  }

  public onChestRewardApplied(option: UpgradeOption): void {
    if (option.kind === "heal") {
      this.playerHp = Math.min(
        this.playerMaxHp,
        this.playerHp + GAME_CONFIG.HEAL_FALLBACK_AMOUNT * 2,
      );
      this.callbacks.onVitalsChange(this.playerHp, this.playerMaxHp);
    } else if (option.kind === "passive") {
      this.recomputePassives(option.id === "passive_3");
    }
  }

  private recomputePassives(healMaxHpDelta: boolean): void {
    const owned = this.callbacks.getPassives();
    const lv = (id: string) => owned.find((p) => p.id === id)?.level ?? 0;

    const oldMaxHp = this.playerMaxHp;
    const nattoLv = lv("passive_1");
    const beefLv = lv("passive_2");
    const ankouLv = lv("passive_3");
    const melonLv = lv("passive_4");
    const txLv = lv("passive_5");
    const umeLv = lv("passive_6");
    const kuriLv = lv("passive_7");
    const daibutsuLv = lv("passive_8");

    this.passives.enemySpeedMult = Math.max(0.5, 1 - nattoLv * 0.1);
    this.passives.damageMult = 1 + beefLv * 0.1;
    this.passives.maxHpMult = 1 + ankouLv * 0.2;
    this.passives.hpRegen = melonLv * 0.5;
    this.passives.moveSpeedMult = 1 + txLv * 0.1;
    this.passives.cooldownMult = 0.92 ** umeLv;
    this.passives.armor = kuriLv;
    this.passives.expMult = 1 + daibutsuLv * 0.15;

    const nextMaxHp = Math.round(
      GAME_CONFIG.PLAYER_BASE_HP * this.passives.maxHpMult,
    );
    this.playerMaxHp = nextMaxHp;
    if (healMaxHpDelta && nextMaxHp > oldMaxHp) {
      this.playerHp = Math.min(
        this.playerMaxHp,
        this.playerHp + (nextMaxHp - oldMaxHp),
      );
    } else {
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp);
    }
    this.callbacks.onVitalsChange(this.playerHp, this.playerMaxHp);
  }

  private step(dt: number): void {
    this.elapsedSec += dt;

    // Update second counter in Pinia ONLY when integer second changes
    const curSec = Math.floor(this.elapsedSec);
    if (curSec !== this.lastReportedSecond) {
      this.lastReportedSecond = curSec;
      this.callbacks.onSecondChange(curSec);
    }

    // 10-minute survival clear condition
    if (this.elapsedSec >= GAME_CONFIG.MAX_TIME_SECONDS) {
      this.callbacks.onClear("time");
      return;
    }

    // Passive HP regen
    if (this.passives.hpRegen > 0 && this.playerHp < this.playerMaxHp) {
      this.playerHp = Math.min(
        this.playerMaxHp,
        this.playerHp + this.passives.hpRegen * dt,
      );
      this.callbacks.onVitalsChange(this.playerHp, this.playerMaxHp);
    }

    if (this.playerInvincible > 0) this.playerInvincible -= dt;
    if (this.playerFlash > 0) this.playerFlash -= dt;
    if (this.screenShake > 0)
      this.screenShake = Math.max(0, this.screenShake - dt * 28);

    this.updatePlayer(dt);
    this.updateSpawning(dt);
    this.rebuildEnemyGrid();
    this.updateWeapons(dt);
    this.updateProjectiles(dt);
    this.updateZones(dt);
    this.updateDragons(dt);
    this.updateEnemies(dt);
    this.updateEnemyBullets(dt);
    this.updatePickups(dt);
    this.updateParticles(dt);
    this.updateJoystickVisual(true);
    this.syncCameraAndGround();

    if (this.pendingLevelUps > 0 && this.callbacks.getPhase() === "playing") {
      this.pendingLevelUps -= 1;
      this.callbacks.onLevelUp();
    }
  }

  private updatePlayer(dt: number): void {
    if (!this.input) return;
    this.input.getMoveVector(this.moveVec);
    const speed = GAME_CONFIG.PLAYER_BASE_SPEED * this.passives.moveSpeedMult;
    this.playerX += this.moveVec.x * speed * dt;
    this.playerY += this.moveVec.y * speed * dt;

    if (Math.abs(this.moveVec.x) > 0.05) {
      this.playerFacing = this.moveVec.x >= 0 ? 1 : -1;
    }

    const moving = Math.hypot(this.moveVec.x, this.moveVec.y) > 0.05;
    if (moving) {
      this.walkAnimTime += dt * 11;
    }

    this.playerSprite.x = this.playerX;
    this.playerSprite.y =
      this.playerY + (moving ? Math.sin(this.walkAnimTime) * 2.5 : 0);
    const baseScale = Math.abs(this.playerSprite.scale.y);
    this.playerSprite.scale.x = this.playerFacing >= 0 ? baseScale : -baseScale;
    this.playerSprite.tint = this.playerFlash > 0 ? 0xff7070 : 0xffffff;
    this.playerSprite.alpha =
      this.playerInvincible > 0 &&
      Math.floor(this.playerInvincible * 18) % 2 === 0
        ? 0.6
        : 1;

    this.playerShadow.x = this.playerX;
    this.playerShadow.y = this.playerY + 20;
  }

  private updateSpawning(dt: number): void {
    const seg = getWaveSegment(this.elapsedSec);

    // Boss spawn triggers (exact 1 instance)
    if (
      seg.bossId === "mid_boss" &&
      !this.midBossSpawned &&
      this.elapsedSec >= (seg.bossSpawnSec ?? 240)
    ) {
      this.midBossSpawned = true;
      this.spawnBoss("mid_boss");
      this.callbacks.onBanner("中ボス「家電の合体ロボット」出現！");
    } else if (
      seg.bossId === "final_boss" &&
      !this.finalBossSpawned &&
      this.elapsedSec >= (seg.bossSpawnSec ?? 480)
    ) {
      this.finalBossSpawned = true;
      this.spawnBoss("final_boss");
      this.callbacks.onBanner("ラスボス「ダイダラボウ」降臨！");
    }

    this.spawnTimer -= dt;
    if (this.spawnTimer > 0) return;
    this.spawnTimer = seg.spawnInterval;

    if (this.enemyPool.count >= seg.maxActive) return;

    const ringDist = Math.hypot(this.viewW, this.viewH) * 0.55 + 48;
    const toSpawn = Math.min(
      seg.spawnBatch,
      seg.maxActive - this.enemyPool.count,
    );
    for (let i = 0; i < toSpawn; i++) {
      const id = seg.enemies[Math.floor(Math.random() * seg.enemies.length)]!;
      const ang = Math.random() * Math.PI * 2;
      const sx = this.playerX + Math.cos(ang) * ringDist;
      const sy = this.playerY + Math.sin(ang) * ringDist;
      this.spawnEnemyAt(id, sx, sy);
    }
  }

  private spawnBoss(id: EnemyId): void {
    const dist = Math.max(this.viewW, this.viewH) * 0.45 + 60;
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.2;
    const boss = this.spawnEnemyAt(
      id,
      this.playerX + Math.cos(ang) * dist,
      this.playerY + Math.sin(ang) * dist,
    );
    this.callbacks.onBossChange({
      id: boss.id,
      name: ENEMIES[id].name,
      hp: boss.hp,
      maxHp: boss.maxHp,
    });
  }

  private spawnEnemyAt(id: EnemyId, x: number, y: number): EnemyEntity {
    const def = ENEMIES[id];
    const e = this.enemyPool.acquire();
    e.id = id;
    e.sprite.texture = this.textures!.enemies[id];
    e.x = x;
    e.y = y;
    e.sprite.x = x;
    e.sprite.y = y;
    e.radius = def.radius;
    e.hp = def.hp;
    e.maxHp = def.hp;
    e.speed = def.speed;
    e.damage = def.damage;
    e.exp = def.exp;
    e.isBoss = Boolean(def.isBoss);
    e.dropsChest = Boolean(def.dropsChest);
    e.triggersClear = Boolean(def.triggersClear);
    e.orbitSign = Math.random() < 0.5 ? 1 : -1;
    e.attackTimer = def.id === "mid_boss" ? 1.8 : 2.2;
    e.phaseTimer = 0;
    e.isCharging = false;

    if (def.behavior === "charge") {
      const dx = this.playerX - x;
      const dy = this.playerY - y;
      const d = Math.hypot(dx, dy) || 1;
      e.chargeDirX = dx / d;
      e.chargeDirY = dy / d;
      e.sprite.rotation = Math.atan2(e.chargeDirY, e.chargeDirX);
    }

    return e;
  }

  private rebuildEnemyGrid(): void {
    this.enemyGrid.clear();
    const list = this.enemyPool.active;
    for (let i = 0; i < list.length; i++) {
      const e = list[i]!;
      this.enemyGrid.insert(i, e.x, e.y, e.radius);
    }
  }

  private findNearestEnemy(maxRange: number): EnemyEntity | null {
    const list = this.enemyPool.active;
    let best: EnemyEntity | null = null;
    let bestDistSq = maxRange * maxRange;
    for (let i = 0; i < list.length; i++) {
      const e = list[i]!;
      const dx = e.x - this.playerX;
      const dy = e.y - this.playerY;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = e;
      }
    }
    return best;
  }

  private updateWeapons(dt: number): void {
    const owned = this.callbacks.getWeapons();
    let hasInro = false;

    for (let i = 0; i < owned.length; i++) {
      const w = owned[i]!;
      const stats = getWeaponStats(w.id, w.level);
      const dmg = stats.damage * this.passives.damageMult;
      const cd = stats.cooldown * this.passives.cooldownMult;

      if (w.id === "weapon_4") {
        hasInro = true;
        this.inroAuraSprite.visible = true;
        this.inroAuraSprite.x = this.playerX;
        this.inroAuraSprite.y = this.playerY;
        const size = stats.radius * 2;
        this.inroAuraSprite.width = size;
        this.inroAuraSprite.height = size;
        this.inroAuraSprite.rotation += dt * 0.55;
      }

      this.weaponCooldowns[w.id] -= dt;
      if (this.weaponCooldowns[w.id] > 0) continue;
      this.weaponCooldowns[w.id] = cd;

      switch (w.id) {
        case "weapon_1": {
          // 宇宙ロケット: nearest-enemy piercing rockets
          const target = this.findNearestEnemy(stats.range);
          let baseAngle = this.playerFacing >= 0 ? 0 : Math.PI;
          if (target) {
            baseAngle = Math.atan2(
              target.y - this.playerY,
              target.x - this.playerX,
            );
          }
          const spread = 0.14;
          for (let c = 0; c < stats.count; c++) {
            const offset = (c - (stats.count - 1) / 2) * spread;
            const ang = baseAngle + offset;
            const p = this.projPool.acquire();
            p.kind = "rocket";
            p.sprite.texture = this.textures!.weapons.weapon_1;
            p.sprite.width = 28;
            p.sprite.height = 28;
            p.sprite.rotation = ang + Math.PI / 2;
            p.x = this.playerX;
            p.y = this.playerY;
            p.vx = Math.cos(ang) * stats.speed;
            p.vy = Math.sin(ang) * stats.speed;
            p.radius = stats.radius;
            p.damage = dmg;
            p.pierce = stats.pierce;
            p.life = stats.duration;
          }
          break;
        }
        case "weapon_2": {
          // ガマの油: fiery oil pool zones near player
          for (let c = 0; c < stats.count; c++) {
            const ang = Math.random() * Math.PI * 2;
            const dist = 55 + Math.random() * stats.range;
            const z = this.zonePool.acquire();
            z.kind = "fire";
            z.sprite.texture = this.textures!.ringFire;
            z.x = this.playerX + Math.cos(ang) * dist;
            z.y = this.playerY + Math.sin(ang) * dist;
            z.radius = stats.radius;
            z.halfW = stats.radius;
            z.halfH = stats.radius;
            z.sprite.width = stats.radius * 2;
            z.sprite.height = stats.radius * 2;
            z.damage = dmg;
            z.life = stats.duration;
            z.maxLife = stats.duration;
            z.tickInterval = 0.4;
          }
          break;
        }
        case "weapon_3": {
          // バラの鞭: left & right horizontal whip slashes with knockback
          const halfW = stats.range * 0.5;
          const halfH = stats.radius;
          for (const dir of [-1, 1]) {
            const z = this.zonePool.acquire();
            z.kind = "whip";
            z.sprite.texture = this.textures!.whipSlash;
            z.x = this.playerX + dir * (halfW + 16);
            z.y = this.playerY;
            z.halfW = halfW;
            z.halfH = halfH;
            z.radius = halfW;
            z.sprite.width = halfW * 2;
            z.sprite.height = halfH * 2;
            z.damage = dmg;
            z.life = stats.duration;
            z.maxLife = stats.duration;
            z.knockback = 240 * dir;
            z.tickInterval = 1;
          }
          break;
        }
        case "weapon_4": {
          // 黄門様の印籠: persistent golden aura tick
          this.enemyGrid.queryInto(
            this.playerX,
            this.playerY,
            stats.radius + 50,
            this.queryBuf,
          );
          for (let q = 0; q < this.queryBuf.length; q++) {
            const e = this.enemyPool.active[this.queryBuf[q]!];
            if (!e || e.hp <= 0) continue;
            const d = Math.hypot(e.x - this.playerX, e.y - this.playerY);
            if (d <= stats.radius + e.radius) {
              this.damageEnemy(e, dmg, 0, 0);
            }
          }
          break;
        }
        case "weapon_5": {
          // レンコンマシンガン: radial 360° bullets
          const offset = Math.random() * 0.25;
          for (let c = 0; c < stats.count; c++) {
            const ang = offset + (c / stats.count) * Math.PI * 2;
            const p = this.projPool.acquire();
            p.kind = "renkon";
            p.sprite.texture = this.textures!.playerBullet;
            p.sprite.width = 14;
            p.sprite.height = 14;
            p.x = this.playerX;
            p.y = this.playerY;
            p.vx = Math.cos(ang) * stats.speed;
            p.vy = Math.sin(ang) * stats.speed;
            p.radius = stats.radius;
            p.damage = dmg;
            p.pierce = stats.pierce;
            p.life = stats.duration;
          }
          break;
        }
        case "weapon_6": {
          // 土浦花火砲: explosive firework shot
          const target = this.findNearestEnemy(stats.range);
          const ang = target
            ? Math.atan2(target.y - this.playerY, target.x - this.playerX)
            : this.playerFacing >= 0
              ? 0
              : Math.PI;
          const p = this.projPool.acquire();
          p.kind = "firework";
          p.sprite.texture = this.textures!.weapons.weapon_6;
          p.sprite.width = 24;
          p.sprite.height = 24;
          p.sprite.rotation = ang;
          p.x = this.playerX;
          p.y = this.playerY;
          p.vx = Math.cos(ang) * stats.speed;
          p.vy = Math.sin(ang) * stats.speed;
          p.radius = 12;
          p.damage = dmg;
          p.pierce = 1;
          p.life = stats.duration;
          p.explosionRadius = stats.radius;
          break;
        }
        case "weapon_7": {
          // ハクレンジャンプ: random on-screen high-damage leaping splash
          const pad = 48;
          const halfW = Math.max(80, this.viewW * 0.5 - pad);
          const halfH = Math.max(80, this.viewH * 0.5 - pad);
          for (let c = 0; c < stats.count; c++) {
            const tx = this.playerX + (Math.random() * 2 - 1) * halfW;
            const ty = this.playerY + (Math.random() * 2 - 1) * halfH;
            const z = this.zonePool.acquire();
            z.kind = "splash";
            z.sprite.texture = this.textures!.ringSplash;
            z.x = tx;
            z.y = ty;
            z.radius = stats.radius;
            z.halfW = stats.radius;
            z.halfH = stats.radius;
            z.sprite.width = stats.radius * 2;
            z.sprite.height = stats.radius * 2;
            z.damage = dmg;
            z.life = stats.duration;
            z.maxLife = stats.duration;
            z.tickInterval = 1;
            this.spawnBurst(tx, ty, 0x7ad7f0, 7);
          }
          break;
        }
        case "weapon_8": {
          // 龍ヶ崎ドラゴン: swooping dragon tearing through enemies
          const d = this.dragonPool.acquire();
          d.sprite.texture = this.textures!.weapons.weapon_8;
          const ang = Math.random() * Math.PI * 2;
          d.x = this.playerX;
          d.y = this.playerY;
          d.vx = Math.cos(ang) * stats.speed;
          d.vy = Math.sin(ang) * stats.speed;
          d.radius = stats.radius;
          d.damage = dmg;
          d.life = stats.duration;
          d.sprite.width = 64;
          d.sprite.height = 64;
          this.callbacks.onBanner(`${WEAPONS.weapon_8.name} 召喚！`);
          break;
        }
      }
    }

    if (!hasInro) {
      this.inroAuraSprite.visible = false;
    }
  }

  private updateProjectiles(dt: number): void {
    const projs = this.projPool.active;
    for (let i = projs.length - 1; i >= 0; i--) {
      const p = projs[i]!;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      p.sprite.x = p.x;
      p.sprite.y = p.y;

      let shouldRelease = p.life <= 0;

      if (!shouldRelease) {
        this.enemyGrid.queryInto(p.x, p.y, p.radius + 48, this.queryBuf);
        for (let q = 0; q < this.queryBuf.length; q++) {
          const e = this.enemyPool.active[this.queryBuf[q]!];
          if (!e || e.hp <= 0) continue;
          const d = Math.hypot(e.x - p.x, e.y - p.y);
          if (d > p.radius + e.radius) continue;

          const serial = this.enemySerialMap.get(e) ?? 0;
          if (p.hitIds.includes(serial)) continue;
          p.hitIds.push(serial);

          if (p.kind === "firework") {
            this.triggerExplosion(p.x, p.y, p.explosionRadius, p.damage);
            shouldRelease = true;
            break;
          }

          this.damageEnemy(e, p.damage, p.vx * 0.25, p.vy * 0.25);
          p.pierce -= 1;
          if (p.pierce <= 0) {
            shouldRelease = true;
            break;
          }
        }
      }

      if (shouldRelease) {
        this.projPool.releaseAt(i);
      }
    }
  }

  private triggerExplosion(
    x: number,
    y: number,
    radius: number,
    damage: number,
  ): void {
    const z = this.zonePool.acquire();
    z.kind = "explosion";
    z.sprite.texture = this.textures!.ringExplosion;
    z.x = x;
    z.y = y;
    z.radius = radius;
    z.halfW = radius;
    z.halfH = radius;
    z.sprite.width = radius * 2;
    z.sprite.height = radius * 2;
    z.damage = damage;
    z.life = 0.32;
    z.maxLife = 0.32;
    z.didDamageOnce = true;

    this.enemyGrid.queryInto(x, y, radius + 48, this.queryBuf);
    for (let q = 0; q < this.queryBuf.length; q++) {
      const e = this.enemyPool.active[this.queryBuf[q]!];
      if (!e || e.hp <= 0) continue;
      const dx = e.x - x;
      const dy = e.y - y;
      const d = Math.hypot(dx, dy);
      if (d <= radius + e.radius) {
        const inv = d > 0.01 ? 1 / d : 0;
        this.damageEnemy(e, damage, dx * inv * 120, dy * inv * 120);
      }
    }
    this.spawnBurst(x, y, 0xffd86b, 10);
  }

  private updateZones(dt: number): void {
    const zones = this.zonePool.active;
    for (let i = zones.length - 1; i >= 0; i--) {
      const z = zones[i]!;
      z.life -= dt;
      z.sprite.x = z.x;
      z.sprite.y = z.y;

      if (z.kind === "fire") {
        z.sprite.alpha = Math.min(0.85, (z.life / z.maxLife) * 1.4);
        z.tickTimer -= dt;
        if (z.tickTimer <= 0) {
          z.tickTimer = z.tickInterval;
          this.enemyGrid.queryInto(z.x, z.y, z.radius + 48, this.queryBuf);
          for (let q = 0; q < this.queryBuf.length; q++) {
            const e = this.enemyPool.active[this.queryBuf[q]!];
            if (!e || e.hp <= 0) continue;
            if (Math.hypot(e.x - z.x, e.y - z.y) <= z.radius + e.radius) {
              this.damageEnemy(e, z.damage, 0, 0);
            }
          }
        }
      } else if (z.kind === "whip") {
        z.sprite.alpha = Math.max(0, z.life / z.maxLife);
        if (!z.didDamageOnce) {
          z.didDamageOnce = true;
          this.enemyGrid.queryInto(z.x, z.y, z.halfW + 48, this.queryBuf);
          for (let q = 0; q < this.queryBuf.length; q++) {
            const e = this.enemyPool.active[this.queryBuf[q]!];
            if (!e || e.hp <= 0) continue;
            if (
              Math.abs(e.x - z.x) <= z.halfW + e.radius &&
              Math.abs(e.y - z.y) <= z.halfH + e.radius
            ) {
              this.damageEnemy(e, z.damage, z.knockback, 0);
            }
          }
        }
      } else if (z.kind === "splash") {
        const progress = 1 - z.life / z.maxLife;
        const scale = 0.65 + progress * 0.5;
        z.sprite.width = z.radius * 2 * scale;
        z.sprite.height = z.radius * 2 * scale;
        z.sprite.alpha = Math.max(0, 1 - progress);
        if (!z.didDamageOnce) {
          z.didDamageOnce = true;
          this.enemyGrid.queryInto(z.x, z.y, z.radius + 48, this.queryBuf);
          for (let q = 0; q < this.queryBuf.length; q++) {
            const e = this.enemyPool.active[this.queryBuf[q]!];
            if (!e || e.hp <= 0) continue;
            if (Math.hypot(e.x - z.x, e.y - z.y) <= z.radius + e.radius) {
              this.damageEnemy(e, z.damage, 0, -90);
            }
          }
        }
      } else if (z.kind === "explosion") {
        const progress = 1 - z.life / z.maxLife;
        const scale = 0.5 + progress * 0.7;
        z.sprite.width = z.radius * 2 * scale;
        z.sprite.height = z.radius * 2 * scale;
        z.sprite.alpha = Math.max(0, 1 - progress);
      }

      if (z.life <= 0) {
        this.zonePool.releaseAt(i);
      }
    }
  }

  private updateDragons(dt: number): void {
    const dragons = this.dragonPool.active;
    const halfW = this.viewW * 0.5;
    const halfH = this.viewH * 0.5;

    for (let i = dragons.length - 1; i >= 0; i--) {
      const d = dragons[i]!;
      d.life -= dt;
      d.turnTimer -= dt;
      d.hitCooldown -= dt;

      if (d.turnTimer <= 0) {
        d.turnTimer = 0.65 + Math.random() * 0.45;
        const target = this.findNearestEnemy(520);
        if (target) {
          const ang =
            Math.atan2(target.y - d.y, target.x - d.x) +
            (Math.random() - 0.5) * 0.4;
          const spd = Math.hypot(d.vx, d.vy) || 340;
          d.vx = Math.cos(ang) * spd;
          d.vy = Math.sin(ang) * spd;
        }
      }

      d.x += d.vx * dt;
      d.y += d.vy * dt;

      // Bounce loosely inside current viewport around player
      if (d.x < this.playerX - halfW + 24 && d.vx < 0) d.vx = -d.vx;
      if (d.x > this.playerX + halfW - 24 && d.vx > 0) d.vx = -d.vx;
      if (d.y < this.playerY - halfH + 24 && d.vy < 0) d.vy = -d.vy;
      if (d.y > this.playerY + halfH - 24 && d.vy > 0) d.vy = -d.vy;

      d.sprite.x = d.x;
      d.sprite.y = d.y;
      d.sprite.scale.x =
        d.vx >= 0 ? Math.abs(d.sprite.scale.y) : -Math.abs(d.sprite.scale.y);

      if (d.hitCooldown <= 0) {
        d.hitCooldown = 0.14;
        this.enemyGrid.queryInto(d.x, d.y, d.radius + 48, this.queryBuf);
        for (let q = 0; q < this.queryBuf.length; q++) {
          const e = this.enemyPool.active[this.queryBuf[q]!];
          if (!e || e.hp <= 0) continue;
          if (Math.hypot(e.x - d.x, e.y - d.y) <= d.radius + e.radius) {
            this.damageEnemy(e, d.damage, d.vx * 0.45, d.vy * 0.45);
          }
        }
        this.spawnBurst(d.x, d.y, 0x52c77e, 2);
      }

      if (d.life <= 0) {
        this.dragonPool.releaseAt(i);
      }
    }
  }

  private damageEnemy(
    e: EnemyEntity,
    amount: number,
    knockX: number,
    knockY: number,
  ): void {
    e.hp -= amount;
    e.flashTimer = 0.1;
    const resist = e.isBoss ? 0.12 : 1;
    e.knockX += knockX * resist;
    e.knockY += knockY * resist;
  }

  private updateEnemies(dt: number): void {
    const list = this.enemyPool.active;
    const maxDist = Math.hypot(this.viewW, this.viewH) * 0.85 + 160;
    let activeBoss: BossHudState | null = null;

    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i]!;

      if (e.hp <= 0) {
        this.handleEnemyDefeated(e, i);
        continue;
      }

      const def = ENEMIES[e.id];
      const dx = this.playerX - e.x;
      const dy = this.playerY - e.y;
      const dist = Math.hypot(dx, dy) || 1;
      const speed = e.speed * this.passives.enemySpeedMult;

      // Behavior movement
      if (def.behavior === "charge") {
        e.vx = e.chargeDirX * speed;
        e.vy = e.chargeDirY * speed;
      } else if (def.behavior === "orbit") {
        const toX = dx / dist;
        const toY = dy / dist;
        const tangX = -toY * e.orbitSign;
        const tangY = toX * e.orbitSign;
        const radialWeight = dist > 180 ? 0.55 : 0.25;
        e.vx = (toX * radialWeight + tangX * 0.85) * speed;
        e.vy = (toY * radialWeight + tangY * 0.85) * speed;
      } else if (def.behavior === "boss_mid") {
        e.vx = (dx / dist) * speed;
        e.vy = (dy / dist) * speed;
        e.attackTimer -= dt;
        if (e.attackTimer <= 0) {
          e.attackTimer = 2.6;
          this.fireEnemyRing(e.x, e.y, 8, 170, 14);
        }
      } else if (def.behavior === "boss_final") {
        e.phaseTimer += dt;
        if (e.phaseTimer > 4.2 && !e.isCharging) {
          e.isCharging = true;
          e.phaseTimer = 0;
          e.chargeDirX = dx / dist;
          e.chargeDirY = dy / dist;
          this.screenShake = 6;
        } else if (e.isCharging && e.phaseTimer > 1.05) {
          e.isCharging = false;
          e.phaseTimer = 0;
          this.fireEnemyRing(e.x, e.y, 14, 210, 20);
        }
        if (e.isCharging) {
          e.vx = e.chargeDirX * speed * 2.2;
          e.vy = e.chargeDirY * speed * 2.2;
        } else {
          e.vx = (dx / dist) * speed;
          e.vy = (dy / dist) * speed;
        }
      } else {
        e.vx = (dx / dist) * speed;
        e.vy = (dy / dist) * speed;
      }

      // Soft separation using spatial grid (skip for high-speed chargers)
      if (def.behavior !== "charge") {
        this.enemyGrid.queryInto(e.x, e.y, e.radius * 2, this.queryBuf);
        let sepX = 0;
        let sepY = 0;
        let checked = 0;
        for (let q = 0; q < this.queryBuf.length && checked < 6; q++) {
          const otherIdx = this.queryBuf[q]!;
          if (otherIdx === i) continue;
          const other = list[otherIdx];
          if (!other) continue;
          const ox = e.x - other.x;
          const oy = e.y - other.y;
          const odSq = ox * ox + oy * oy;
          const minSep = e.radius + other.radius;
          if (odSq > 0.001 && odSq < minSep * minSep) {
            const od = Math.sqrt(odSq);
            const push = (minSep - od) * 2.2;
            sepX += (ox / od) * push;
            sepY += (oy / od) * push;
            checked += 1;
          }
        }
        e.vx += sepX;
        e.vy += sepY;
      }

      e.x += (e.vx + e.knockX) * dt;
      e.y += (e.vy + e.knockY) * dt;
      e.knockX *= Math.pow(0.08, dt);
      e.knockY *= Math.pow(0.08, dt);

      // Keep bosses & regular enemies near viewport
      if (dist > maxDist) {
        if (e.isBoss || def.behavior !== "charge") {
          const ang = Math.random() * Math.PI * 2;
          const rDist = Math.hypot(this.viewW, this.viewH) * 0.54 + 32;
          e.x = this.playerX + Math.cos(ang) * rDist;
          e.y = this.playerY + Math.sin(ang) * rDist;
          if (def.behavior === "charge") {
            const ndx = this.playerX - e.x;
            const ndy = this.playerY - e.y;
            const nd = Math.hypot(ndx, ndy) || 1;
            e.chargeDirX = ndx / nd;
            e.chargeDirY = ndy / nd;
          }
        } else {
          this.enemyPool.releaseAt(i);
          continue;
        }
      }

      // Off-screen visibility culling
      const sx = Math.abs(e.x - this.playerX);
      const sy = Math.abs(e.y - this.playerY);
      const onScreen = sx < this.viewW * 0.6 + 60 && sy < this.viewH * 0.6 + 60;
      e.sprite.visible = onScreen;
      if (onScreen) {
        e.sprite.x = e.x;
        e.sprite.y = e.y;
        if (e.flashTimer > 0) {
          e.flashTimer -= dt;
          e.sprite.tint = 0xffffff;
          e.sprite.alpha = 0.72;
        } else {
          e.sprite.alpha = 1;
        }
        if (def.behavior === "boss_final") {
          e.sprite.rotation += dt * (e.isCharging ? 6 : 1.4);
        }
      }

      if (e.isBoss) {
        activeBoss = {
          id: e.id,
          name: def.name,
          hp: e.hp,
          maxHp: e.maxHp,
        };
      }

      // Player contact damage
      if (
        this.playerInvincible <= 0 &&
        dist < e.radius + GAME_CONFIG.PLAYER_RADIUS - 3
      ) {
        this.damagePlayer(e.damage);
      }
    }

    this.callbacks.onBossChange(activeBoss);
  }

  private handleEnemyDefeated(e: EnemyEntity, index: number): void {
    const { x, y, exp, dropsChest, triggersClear } = e;
    const color = ENEMIES[e.id].color;
    this.enemyPool.releaseAt(index);

    this.kills += 1;
    this.callbacks.onKillsChange(this.kills);
    this.spawnBurst(x, y, color, e.isBoss ? 22 : 5);

    if (dropsChest) {
      this.spawnPickup("chest", x, y, 0);
      this.callbacks.onBanner("中ボス撃破！ 宝箱が出現しました！");
    } else if (exp > 0) {
      this.spawnPickup("hoshiimo", x, y, exp);
    }

    if (triggersClear) {
      this.callbacks.onClear("boss");
    }
  }

  private fireEnemyRing(
    x: number,
    y: number,
    count: number,
    speed: number,
    damage: number,
  ): void {
    const baseAngle = Math.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const ang = baseAngle + (i / count) * Math.PI * 2;
      const b = this.enemyBulletPool.acquire();
      b.x = x;
      b.y = y;
      b.vx = Math.cos(ang) * speed;
      b.vy = Math.sin(ang) * speed;
      b.radius = 8;
      b.damage = damage;
      b.life = 4.2;
      b.sprite.x = x;
      b.sprite.y = y;
    }
  }

  private updateEnemyBullets(dt: number): void {
    const list = this.enemyBulletPool.active;
    for (let i = list.length - 1; i >= 0; i--) {
      const b = list[i]!;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      b.sprite.x = b.x;
      b.sprite.y = b.y;

      const hit =
        this.playerInvincible <= 0 &&
        Math.hypot(b.x - this.playerX, b.y - this.playerY) <
          b.radius + GAME_CONFIG.PLAYER_RADIUS - 3;

      if (hit) {
        this.damagePlayer(b.damage);
        this.enemyBulletPool.releaseAt(i);
        continue;
      }

      if (b.life <= 0) {
        this.enemyBulletPool.releaseAt(i);
      }
    }
  }

  private damagePlayer(rawDamage: number): void {
    const mitigated = Math.max(1, rawDamage - this.passives.armor);
    this.playerHp = Math.max(0, this.playerHp - mitigated);
    this.playerInvincible = GAME_CONFIG.PLAYER_INVINCIBLE_SEC;
    this.playerFlash = 0.16;
    this.screenShake = 7;
    this.callbacks.onVitalsChange(this.playerHp, this.playerMaxHp);

    if (this.playerHp <= 0) {
      this.callbacks.onGameOver();
    }
  }

  private spawnPickup(
    kind: "hoshiimo" | "chest",
    x: number,
    y: number,
    value: number,
  ): void {
    // Soft cap on simultaneous gems to avoid clutter
    if (kind === "hoshiimo" && this.pickupPool.count >= 280) {
      // Merge into nearest gem or skip
      const existing = this.pickupPool.active[0];
      if (existing && existing.kind === "hoshiimo") {
        existing.value += value;
        return;
      }
    }
    const p = this.pickupPool.acquire();
    p.kind = kind;
    p.sprite.texture =
      kind === "chest" ? this.textures!.chest : this.textures!.hoshiimo;
    const size = kind === "chest" ? 36 : 22;
    p.sprite.width = size;
    p.sprite.height = size;
    p.x = x;
    p.y = y;
    p.sprite.x = x;
    p.sprite.y = y;
    p.value = value;
  }

  private updatePickups(dt: number): void {
    const list = this.pickupPool.active;
    const pickupRadius = GAME_CONFIG.PLAYER_PICKUP_RADIUS;

    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i]!;
      const dx = this.playerX - p.x;
      const dy = this.playerY - p.y;
      const dist = Math.hypot(dx, dy);

      if (p.kind === "hoshiimo" && dist < pickupRadius) {
        p.magnetized = true;
      }
      if (p.magnetized && dist > 1) {
        const pullSpeed = 360;
        p.x += (dx / dist) * pullSpeed * dt;
        p.y += (dy / dist) * pullSpeed * dt;
      }

      p.bobPhase += dt * 4;
      const onScreen =
        Math.abs(p.x - this.playerX) < this.viewW * 0.6 + 40 &&
        Math.abs(p.y - this.playerY) < this.viewH * 0.6 + 40;
      p.sprite.visible = onScreen;
      if (onScreen) {
        p.sprite.x = p.x;
        p.sprite.y = p.y + Math.sin(p.bobPhase) * 2.5;
      }

      if (dist < GAME_CONFIG.PLAYER_RADIUS + 12) {
        if (p.kind === "chest") {
          const reward = this.callbacks.onChestPickup();
          this.onChestRewardApplied(reward);
        } else {
          this.gainExp(p.value * this.passives.expMult);
        }
        this.pickupPool.releaseAt(i);
      }
    }
  }

  private gainExp(amount: number): void {
    this.exp += amount;
    while (this.exp >= this.nextLevelExp) {
      this.exp -= this.nextLevelExp;
      this.level += 1;
      this.nextLevelExp = Math.round(this.nextLevelExp * 1.32 + 12);
      this.pendingLevelUps += 1;
    }
    this.callbacks.onExpChange(this.exp, this.nextLevelExp, this.level);
  }

  private spawnBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      if (this.particlePool.count >= 140) break;
      const pt = this.particlePool.acquire();
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 140;
      pt.x = x;
      pt.y = y;
      pt.vx = Math.cos(ang) * spd;
      pt.vy = Math.sin(ang) * spd;
      pt.life = 0.25 + Math.random() * 0.2;
      pt.maxLife = pt.life;
      pt.scaleStart = 0.25 + Math.random() * 0.3;
      pt.sprite.tint = color;
      pt.sprite.x = x;
      pt.sprite.y = y;
      pt.sprite.scale.set(pt.scaleStart);
    }
  }

  private updateParticles(dt: number): void {
    const list = this.particlePool.active;
    for (let i = list.length - 1; i >= 0; i--) {
      const pt = list[i]!;
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particlePool.releaseAt(i);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.sprite.x = pt.x;
      pt.sprite.y = pt.y;
      const t = pt.life / pt.maxLife;
      pt.sprite.alpha = t;
      pt.sprite.scale.set(pt.scaleStart * t);
    }
  }

  private updateJoystickVisual(showIfActive: boolean): void {
    if (!this.input || !showIfActive || !this.input.joystick.active) {
      this.joystickBase.visible = false;
      this.joystickKnob.visible = false;
      return;
    }
    this.joystickBase.visible = true;
    this.joystickKnob.visible = true;
    this.joystickBase.x = this.input.joystick.baseX;
    this.joystickBase.y = this.input.joystick.baseY;
    this.joystickKnob.x = this.input.joystick.knobX;
    this.joystickKnob.y = this.input.joystick.knobY;
  }

  private syncCameraAndGround(): void {
    if (!this.app) return;
    const shakeX =
      this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake : 0;
    const shakeY =
      this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake : 0;

    this.worldContainer.x = this.viewW * 0.5 - this.playerX + shakeX;
    this.worldContainer.y = this.viewH * 0.5 - this.playerY + shakeY;

    this.ground.width = this.viewW;
    this.ground.height = this.viewH;
    this.ground.tilePosition.x = -this.playerX + this.viewW * 0.5 + shakeX;
    this.ground.tilePosition.y = -this.playerY + this.viewH * 0.5 + shakeY;
  }

  public destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;

    this.input?.destroy();
    this.input = null;

    if (this.app) {
      this.app.ticker.remove(this.onTick);
      if (this.textures) {
        for (const tex of this.textures.allGenerated) {
          tex.destroy(true);
        }
        this.textures = null;
      }
      this.app.destroy(true, { children: true });
      this.app = null;
    }
  }
}
