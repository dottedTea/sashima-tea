import { Assets, Graphics, type Renderer, type Texture } from "pixi.js";
import { ENEMIES } from "./data/enemies";
import type { EnemyDefinition, EnemyId, WeaponId } from "./data/types";

export interface GameTextures {
  player: Texture;
  ground: Texture;
  hoshiimo: Texture;
  chest: Texture;
  weapons: Record<WeaponId, Texture>;
  enemies: Record<EnemyId, Texture>;
  circleWhite: Texture;
  ringGold: Texture;
  ringFire: Texture;
  ringSplash: Texture;
  ringExplosion: Texture;
  whipSlash: Texture;
  enemyBullet: Texture;
  playerBullet: Texture;
  shadow: Texture;
  allGenerated: Texture[];
}

function bakeEnemyTexture(renderer: Renderer, def: EnemyDefinition): Texture {
  const g = new Graphics();
  const r = def.radius;
  const strokeW = def.isBoss ? 4 : 2.5;

  switch (def.shape) {
    case "circle":
      g.circle(0, 0, r)
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      // Minimal pixel-like eyes
      g.rect(-r * 0.4, -r * 0.25, r * 0.24, r * 0.28).fill(0x141e0d);
      g.rect(r * 0.16, -r * 0.25, r * 0.24, r * 0.28).fill(0x141e0d);
      break;
    case "diamond":
      g.poly([0, -r * 1.15, r * 1.15, 0, 0, r * 1.15, -r * 1.15, 0])
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      g.rect(-r * 0.32, -r * 0.22, r * 0.22, r * 0.22).fill(0xfff099);
      g.rect(r * 0.1, -r * 0.22, r * 0.22, r * 0.22).fill(0xfff099);
      break;
    case "triangle":
      g.poly([0, -r * 1.2, r * 1.1, r * 0.9, -r * 1.1, r * 0.9])
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      g.rect(-r * 0.28, r * 0.05, r * 0.2, r * 0.22).fill(0xffffff);
      g.rect(r * 0.1, r * 0.05, r * 0.2, r * 0.22).fill(0xffffff);
      break;
    case "rect_h":
      g.roundRect(-r * 1.45, -r * 0.65, r * 2.9, r * 1.3, 4)
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      g.rect(r * 0.65, -r * 0.35, r * 0.45, r * 0.7).fill(0xffe066);
      break;
    case "rect_v":
      g.roundRect(-r * 0.62, -r * 1.35, r * 1.24, r * 2.7, 4)
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      g.rect(-r * 0.32, -r * 0.55, r * 0.22, r * 0.26).fill(0x2c3820);
      g.rect(r * 0.1, -r * 0.55, r * 0.22, r * 0.26).fill(0x2c3820);
      break;
    case "ellipse":
      g.ellipse(0, 0, r * 1.35, r * 0.85)
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      g.rect(r * 0.35, -r * 0.25, r * 0.28, r * 0.22).fill(0xfff4b8);
      break;
    case "square":
      g.roundRect(-r, -r, r * 2, r * 2, 6)
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      // Robot visor + vents
      g.rect(-r * 0.68, -r * 0.45, r * 1.36, r * 0.38).fill(0x234b73);
      g.rect(-r * 0.5, -r * 0.36, r * 0.35, r * 0.2).fill(0x7ad7f0);
      g.rect(r * 0.15, -r * 0.36, r * 0.35, r * 0.2).fill(0x7ad7f0);
      g.rect(-r * 0.55, r * 0.22, r * 1.1, r * 0.22).fill(0x525d69);
      break;
    case "star": {
      const points: number[] = [];
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? r * 1.12 : r * 0.55;
        const angle = (i * Math.PI) / spikes - Math.PI / 2;
        points.push(Math.cos(angle) * rad, Math.sin(angle) * rad);
      }
      g.poly(points)
        .fill(def.color)
        .stroke({ color: def.strokeColor, width: strokeW });
      g.rect(-r * 0.32, -r * 0.2, r * 0.24, r * 0.2).fill(0xffe066);
      g.rect(r * 0.08, -r * 0.2, r * 0.24, r * 0.2).fill(0xffe066);
      break;
    }
  }

  const texture = renderer.generateTexture({ target: g, resolution: 2 });
  g.destroy();
  return texture;
}

function bakeCircle(
  renderer: Renderer,
  radius: number,
  fill: number,
  fillAlpha: number,
  strokeColor?: number,
  strokeWidth = 0,
): Texture {
  const g = new Graphics();
  g.circle(0, 0, radius).fill({ color: fill, alpha: fillAlpha });
  if (strokeColor !== undefined && strokeWidth > 0) {
    g.circle(0, 0, radius).stroke({ color: strokeColor, width: strokeWidth });
  }
  const tex = renderer.generateTexture({ target: g, resolution: 2 });
  g.destroy();
  return tex;
}

function bakeWhipSlash(renderer: Renderer): Texture {
  const g = new Graphics();
  g.roundRect(-64, -14, 128, 28, 12)
    .fill({ color: 0xe03a50, alpha: 0.9 })
    .stroke({ color: 0xffe6eb, width: 3 });
  g.roundRect(-52, -5, 104, 10, 5).fill({ color: 0xffb3c1, alpha: 0.85 });
  const tex = renderer.generateTexture({ target: g, resolution: 2 });
  g.destroy();
  return tex;
}

export async function createGameTextures(
  renderer: Renderer,
): Promise<GameTextures> {
  const paths = [
    "/images/gallery/retro.png",
    "/images/game/ground-tile.webp",
    "/images/game/hoshiimo.webp",
    "/images/game/chest.webp",
    "/images/game/weapon_1.webp",
    "/images/game/weapon_2.webp",
    "/images/game/weapon_3.webp",
    "/images/game/weapon_4.webp",
    "/images/game/weapon_5.webp",
    "/images/game/weapon_6.webp",
    "/images/game/weapon_7.webp",
    "/images/game/weapon_8.webp",
  ];

  const loaded = await Assets.load<Texture>(paths);

  for (const tex of Object.values(loaded)) {
    tex.source.scaleMode = "nearest";
  }

  const allGenerated: Texture[] = [];
  const enemyIds = Object.keys(ENEMIES) as EnemyId[];
  const enemies = {} as Record<EnemyId, Texture>;
  for (const id of enemyIds) {
    const tex = bakeEnemyTexture(renderer, ENEMIES[id]);
    enemies[id] = tex;
    allGenerated.push(tex);
  }

  const circleWhite = bakeCircle(renderer, 12, 0xffffff, 1);
  const ringGold = bakeCircle(renderer, 80, 0xdfb955, 0.16, 0xffe670, 5);
  const ringFire = bakeCircle(renderer, 64, 0xf5862a, 0.42, 0xffe36b, 4);
  const ringSplash = bakeCircle(renderer, 64, 0x7ad7f0, 0.5, 0xdcebf5, 5);
  const ringExplosion = bakeCircle(renderer, 72, 0xffa040, 0.55, 0xfff066, 6);
  const whipSlash = bakeWhipSlash(renderer);
  const enemyBullet = bakeCircle(renderer, 9, 0xff5a6e, 1, 0x420c14, 2.5);
  const playerBullet = bakeCircle(renderer, 8, 0xfff099, 1, 0x5c450e, 2);
  const shadow = bakeCircle(renderer, 16, 0x10180a, 0.35);

  allGenerated.push(
    circleWhite,
    ringGold,
    ringFire,
    ringSplash,
    ringExplosion,
    whipSlash,
    enemyBullet,
    playerBullet,
    shadow,
  );

  return {
    player: loaded["/images/gallery/retro.png"]!,
    ground: loaded["/images/game/ground-tile.webp"]!,
    hoshiimo: loaded["/images/game/hoshiimo.webp"]!,
    chest: loaded["/images/game/chest.webp"]!,
    weapons: {
      weapon_1: loaded["/images/game/weapon_1.webp"]!,
      weapon_2: loaded["/images/game/weapon_2.webp"]!,
      weapon_3: loaded["/images/game/weapon_3.webp"]!,
      weapon_4: loaded["/images/game/weapon_4.webp"]!,
      weapon_5: loaded["/images/game/weapon_5.webp"]!,
      weapon_6: loaded["/images/game/weapon_6.webp"]!,
      weapon_7: loaded["/images/game/weapon_7.webp"]!,
      weapon_8: loaded["/images/game/weapon_8.webp"]!,
    },
    enemies,
    circleWhite,
    ringGold,
    ringFire,
    ringSplash,
    ringExplosion,
    whipSlash,
    enemyBullet,
    playerBullet,
    shadow,
    allGenerated,
  };
}
