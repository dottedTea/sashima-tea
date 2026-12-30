/**
 * Keyboard (WASD / Arrow keys / Escape) and touch/mouse drag virtual joystick controller.
 * Pure TypeScript (no Vue reactivity).
 */
export interface MoveVector {
  x: number;
  y: number;
}

export interface JoystickState {
  active: boolean;
  baseX: number;
  baseY: number;
  knobX: number;
  knobY: number;
}

const JOYSTICK_MAX_RADIUS = 48;

export class InputController {
  private readonly host: HTMLElement;
  private readonly onPauseKey: () => void;
  private readonly pressedKeys: Set<string> = new Set();
  private activePointerId: number | null = null;
  private dragDirX = 0;
  private dragDirY = 0;

  public readonly joystick: JoystickState = {
    active: false,
    baseX: 0,
    baseY: 0,
    knobX: 0,
    knobY: 0,
  };

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    const code = e.code;
    if (
      code === "ArrowUp" ||
      code === "ArrowDown" ||
      code === "ArrowLeft" ||
      code === "ArrowRight" ||
      code === "Space"
    ) {
      e.preventDefault();
    }
    if (code === "Escape") {
      this.onPauseKey();
      return;
    }
    this.pressedKeys.add(code);
  };

  private readonly handleKeyUp = (e: KeyboardEvent) => {
    this.pressedKeys.delete(e.code);
  };

  private readonly handleBlur = () => {
    this.pressedKeys.clear();
    this.resetPointer();
  };

  private readonly handlePointerDown = (e: PointerEvent) => {
    if (this.activePointerId !== null) return;
    // Ignore clicks on overlaid buttons/modals
    if (
      e.target instanceof Element &&
      e.target.closest("button, a, [role='dialog']")
    ) {
      return;
    }
    const rect = this.host.getBoundingClientRect();
    this.activePointerId = e.pointerId;
    this.joystick.active = true;
    this.joystick.baseX = e.clientX - rect.left;
    this.joystick.baseY = e.clientY - rect.top;
    this.joystick.knobX = this.joystick.baseX;
    this.joystick.knobY = this.joystick.baseY;
    this.dragDirX = 0;
    this.dragDirY = 0;
    try {
      this.host.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture failures
    }
  };

  private readonly handlePointerMove = (e: PointerEvent) => {
    if (this.activePointerId !== e.pointerId || !this.joystick.active) return;
    const rect = this.host.getBoundingClientRect();
    const dx = e.clientX - rect.left - this.joystick.baseX;
    const dy = e.clientY - rect.top - this.joystick.baseY;
    const dist = Math.hypot(dx, dy);
    if (dist > 0.001) {
      const clamped = Math.min(dist, JOYSTICK_MAX_RADIUS);
      const nx = dx / dist;
      const ny = dy / dist;
      this.joystick.knobX = this.joystick.baseX + nx * clamped;
      this.joystick.knobY = this.joystick.baseY + ny * clamped;
      const power = clamped / JOYSTICK_MAX_RADIUS;
      this.dragDirX = nx * power;
      this.dragDirY = ny * power;
    } else {
      this.joystick.knobX = this.joystick.baseX;
      this.joystick.knobY = this.joystick.baseY;
      this.dragDirX = 0;
      this.dragDirY = 0;
    }
  };

  private readonly handlePointerUp = (e: PointerEvent) => {
    if (this.activePointerId === e.pointerId) {
      this.resetPointer();
    }
  };

  constructor(host: HTMLElement, onPauseKey: () => void) {
    this.host = host;
    this.onPauseKey = onPauseKey;

    window.addEventListener("keydown", this.handleKeyDown, { passive: false });
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("blur", this.handleBlur);
    this.host.addEventListener("pointerdown", this.handlePointerDown);
    this.host.addEventListener("pointermove", this.handlePointerMove);
    this.host.addEventListener("pointerup", this.handlePointerUp);
    this.host.addEventListener("pointercancel", this.handlePointerUp);
  }

  private resetPointer(): void {
    this.activePointerId = null;
    this.joystick.active = false;
    this.dragDirX = 0;
    this.dragDirY = 0;
  }

  public getMoveVector(out: MoveVector): void {
    let kx = 0;
    let ky = 0;
    if (this.pressedKeys.has("KeyW") || this.pressedKeys.has("ArrowUp"))
      ky -= 1;
    if (this.pressedKeys.has("KeyS") || this.pressedKeys.has("ArrowDown"))
      ky += 1;
    if (this.pressedKeys.has("KeyA") || this.pressedKeys.has("ArrowLeft"))
      kx -= 1;
    if (this.pressedKeys.has("KeyD") || this.pressedKeys.has("ArrowRight"))
      kx += 1;

    if (kx !== 0 || ky !== 0) {
      const len = Math.hypot(kx, ky);
      out.x = kx / len;
      out.y = ky / len;
      return;
    }

    if (this.joystick.active) {
      out.x = this.dragDirX;
      out.y = this.dragDirY;
      return;
    }

    out.x = 0;
    out.y = 0;
  }

  public destroy(): void {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("blur", this.handleBlur);
    this.host.removeEventListener("pointerdown", this.handlePointerDown);
    this.host.removeEventListener("pointermove", this.handlePointerMove);
    this.host.removeEventListener("pointerup", this.handlePointerUp);
    this.host.removeEventListener("pointercancel", this.handlePointerUp);
    this.resetPointer();
  }
}
