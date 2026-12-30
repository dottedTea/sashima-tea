/**
 * Zero-allocation Spatial Hash Grid for broad-phase 2D collision queries.
 * Avoids O(N^2) checks when hundreds of enemies/projectiles are active.
 * Pure TypeScript (no Vue reactivity).
 */
export class SpatialGrid {
  private readonly cellSize: number;
  private readonly invCellSize: number;
  private readonly buckets: Map<number, number[]> = new Map();
  private readonly usedKeys: number[] = [];
  private stamps: Int32Array;
  private currentStamp = 1;

  constructor(cellSize: number, initialEntityCapacity = 512) {
    this.cellSize = cellSize;
    this.invCellSize = 1 / cellSize;
    this.stamps = new Int32Array(initialEntityCapacity);
  }

  private hash(cx: number, cy: number): number {
    // Pack signed 16-bit cell coordinates into a single integer key.
    return ((cx + 32768) << 16) | ((cy + 32768) & 0xffff);
  }

  public clear(): void {
    for (let i = 0; i < this.usedKeys.length; i++) {
      const bucket = this.buckets.get(this.usedKeys[i]!);
      if (bucket) bucket.length = 0;
    }
    this.usedKeys.length = 0;
  }

  public insert(index: number, x: number, y: number, radius: number): void {
    if (index >= this.stamps.length) {
      const next = new Int32Array(Math.max(index + 64, this.stamps.length * 2));
      next.set(this.stamps);
      this.stamps = next;
    }

    const minCx = Math.floor((x - radius) * this.invCellSize);
    const maxCx = Math.floor((x + radius) * this.invCellSize);
    const minCy = Math.floor((y - radius) * this.invCellSize);
    const maxCy = Math.floor((y + radius) * this.invCellSize);

    for (let cy = minCy; cy <= maxCy; cy++) {
      for (let cx = minCx; cx <= maxCx; cx++) {
        const key = this.hash(cx, cy);
        let bucket = this.buckets.get(key);
        if (!bucket) {
          bucket = [];
          this.buckets.set(key, bucket);
        }
        if (bucket.length === 0) {
          this.usedKeys.push(key);
        }
        bucket.push(index);
      }
    }
  }

  public queryInto(x: number, y: number, radius: number, out: number[]): void {
    out.length = 0;
    this.currentStamp += 1;
    if (this.currentStamp >= 0x7fffffff) {
      this.stamps.fill(0);
      this.currentStamp = 1;
    }
    const stamp = this.currentStamp;

    const minCx = Math.floor((x - radius) * this.invCellSize);
    const maxCx = Math.floor((x + radius) * this.invCellSize);
    const minCy = Math.floor((y - radius) * this.invCellSize);
    const maxCy = Math.floor((y + radius) * this.invCellSize);

    for (let cy = minCy; cy <= maxCy; cy++) {
      for (let cx = minCx; cx <= maxCx; cx++) {
        const bucket = this.buckets.get(this.hash(cx, cy));
        if (!bucket || bucket.length === 0) continue;
        for (let i = 0; i < bucket.length; i++) {
          const idx = bucket[i]!;
          if (idx < this.stamps.length && this.stamps[idx] !== stamp) {
            this.stamps[idx] = stamp;
            out.push(idx);
          }
        }
      }
    }
  }

  public get cellDimension(): number {
    return this.cellSize;
  }
}
