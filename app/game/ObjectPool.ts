/**
 * Generic zero-GC Object Pool using a dense active segment and O(1) swap-and-pop release.
 * Pure TypeScript (no Vue reactivity).
 */
export class ObjectPool<T> {
  public readonly active: T[] = [];
  private readonly inactive: T[] = [];
  private readonly factory: () => T;
  private readonly onReset: (item: T) => void;
  private readonly onRelease: (item: T) => void;

  constructor(
    initialCapacity: number,
    factory: () => T,
    onReset: (item: T) => void,
    onRelease: (item: T) => void,
  ) {
    this.factory = factory;
    this.onReset = onReset;
    this.onRelease = onRelease;
    for (let i = 0; i < initialCapacity; i++) {
      const item = this.factory();
      this.onRelease(item);
      this.inactive.push(item);
    }
  }

  public acquire(): T {
    const item =
      this.inactive.length > 0 ? this.inactive.pop()! : this.factory();
    this.onReset(item);
    this.active.push(item);
    return item;
  }

  public releaseAt(index: number): void {
    const lastIndex = this.active.length - 1;
    if (index < 0 || index > lastIndex) return;
    const item = this.active[index]!;
    this.onRelease(item);
    if (index !== lastIndex) {
      this.active[index] = this.active[lastIndex]!;
    }
    this.active.pop();
    this.inactive.push(item);
  }

  public releaseAll(): void {
    while (this.active.length > 0) {
      const item = this.active.pop()!;
      this.onRelease(item);
      this.inactive.push(item);
    }
  }

  public get count(): number {
    return this.active.length;
  }
}
