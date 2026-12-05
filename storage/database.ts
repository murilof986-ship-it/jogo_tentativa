import AsyncStorage from '@react-native-async-storage/async-storage';

import type { FarmState } from '@/types/farm';

const FARM_STORAGE_KEY = '@math-farm/save-v1';

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function isFarmState(value: unknown): value is FarmState {
  if (!value || typeof value !== 'object') return false;
  const farm = value as Partial<FarmState>;
  return (
    isNonNegativeInteger(farm.coins) &&
    isNonNegativeInteger(farm.seeds) &&
    isNonNegativeInteger(farm.carrots) &&
    isNonNegativeInteger(farm.xp) &&
    isNonNegativeInteger(farm.level) &&
    farm.level >= 1 &&
    Array.isArray(farm.plots) &&
    farm.plots.length === 25 &&
    farm.plots.every((plot) => plot === null || (
      typeof plot === 'object' &&
      plot !== null &&
      typeof plot.plantedAt === 'number'
    ))
  );
}

export async function loadFarm(): Promise<FarmState | null> {
  const saved = await AsyncStorage.getItem(FARM_STORAGE_KEY);
  if (saved === null) return null;

  const parsed: unknown = JSON.parse(saved);
  if (!isFarmState(parsed)) {
    throw new Error('O arquivo salvo da fazenda está inválido.');
  }
  return parsed;
}

export async function saveFarm(farm: FarmState): Promise<void> {
  await AsyncStorage.setItem(FARM_STORAGE_KEY, JSON.stringify(farm));
}
