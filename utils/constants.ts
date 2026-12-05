import type { FarmState } from '@/types/farm';

export const initialFarm: FarmState = {
  coins: 30,
  seeds: 3,
  carrots: 0,
  xp: 0,
  level: 1,
  plots: Array.from({ length: 25 }, () => null),
};
