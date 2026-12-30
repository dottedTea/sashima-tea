import type { WaveSegment } from "./types";

/** 10分間（600秒）のウェーブ進行テーブル */
export const WAVE_SEGMENTS: ReadonlyArray<WaveSegment> = [
  {
    startSec: 0,
    endSec: 60,
    enemies: ["enemy_1"],
    spawnInterval: 1.05,
    spawnBatch: 2,
    maxActive: 60,
    label: "序盤（緩やか）",
  },
  {
    startSec: 60,
    endSec: 120,
    enemies: ["enemy_1", "enemy_2"],
    spawnInterval: 0.9,
    spawnBatch: 3,
    maxActive: 85,
    label: "やや増加",
  },
  {
    startSec: 120,
    endSec: 180,
    enemies: ["enemy_2", "enemy_3"],
    spawnInterval: 0.78,
    spawnBatch: 3,
    maxActive: 110,
    label: "普通",
  },
  {
    startSec: 180,
    endSec: 240,
    enemies: ["enemy_3", "enemy_4"],
    spawnInterval: 0.72,
    spawnBatch: 4,
    maxActive: 135,
    label: "増加",
  },
  {
    startSec: 240,
    endSec: 300,
    enemies: ["enemy_4"],
    spawnInterval: 0.9,
    spawnBatch: 3,
    maxActive: 120,
    bossId: "mid_boss",
    bossSpawnSec: 240,
    label: "中ボス戦",
  },
  {
    startSec: 300,
    endSec: 360,
    enemies: ["enemy_5"],
    spawnInterval: 0.72,
    spawnBatch: 4,
    maxActive: 145,
    label: "後半戦スタート",
  },
  {
    startSec: 360,
    endSec: 420,
    enemies: ["enemy_5", "enemy_6"],
    spawnInterval: 0.62,
    spawnBatch: 5,
    maxActive: 175,
    label: "多い",
  },
  {
    startSec: 420,
    endSec: 480,
    enemies: ["enemy_6", "enemy_7"],
    spawnInterval: 0.54,
    spawnBatch: 5,
    maxActive: 200,
    label: "かなり多い",
  },
  {
    startSec: 480,
    endSec: 540,
    enemies: ["enemy_7"],
    spawnInterval: 0.7,
    spawnBatch: 4,
    maxActive: 165,
    bossId: "final_boss",
    bossSpawnSec: 480,
    label: "ラスボス戦",
  },
  {
    startSec: 540,
    endSec: 600,
    enemies: ["enemy_8"],
    spawnInterval: 0.44,
    spawnBatch: 6,
    maxActive: 230,
    label: "最終ラッシュ",
  },
];

export function getWaveSegment(elapsedSec: number): WaveSegment {
  const clamped = Math.max(0, Math.min(599.999, elapsedSec));
  for (const segment of WAVE_SEGMENTS) {
    if (clamped >= segment.startSec && clamped < segment.endSec) {
      return segment;
    }
  }
  return WAVE_SEGMENTS[WAVE_SEGMENTS.length - 1]!;
}
