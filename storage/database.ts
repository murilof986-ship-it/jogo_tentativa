import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AnimalId, AnimalState, CropId, FarmPlot, FarmState } from '@/types/farm';
import { initialAnimals, initialFarm } from '@/utils/constants';

const FARM_STORAGE_KEY = '@math-farm/save-v1';
const CROP_IDS: CropId[] = ['corn', 'tomato', 'carrot', 'strawberry'];
const ANIMAL_IDS: AnimalId[] = ['horse', 'chicken', 'pig', 'cow'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function readCounts(value: unknown, fallback: Record<CropId, number>): Record<CropId, number> | null {
  if (!isRecord(value)) return null;
  const counts = {} as Record<CropId, number>;
  for (const id of CROP_IDS) {
    const count = value[id];
    if (!isNonNegativeInteger(count)) return null;
    counts[id] = count;
  }
  return { ...fallback, ...counts };
}

function readProducts(value: unknown): Record<AnimalId, number> | null {
  if (!isRecord(value)) return null;
  const products = {} as Record<AnimalId, number>;
  for (const id of ANIMAL_IDS) {
    const count = value[id];
    if (!isNonNegativeInteger(count)) return null;
    products[id] = count;
  }
  return products;
}

function isAnimalState(value: unknown): value is AnimalState {
  if (!isRecord(value)) return false;
  return ['hunger', 'happiness', 'energy'].every((key) => (
    typeof value[key] === 'number' && Number.isFinite(value[key]) &&
    (value[key] as number) >= 0 && (value[key] as number) <= 100
  ));
}

function readAnimals(value: unknown): Record<AnimalId, AnimalState> | null {
  if (!isRecord(value)) return null;
  const animals = {} as Record<AnimalId, AnimalState>;
  for (const id of ANIMAL_IDS) {
    if (!isAnimalState(value[id])) return null;
    animals[id] = value[id];
  }
  return animals;
}

function readPlots(value: unknown): Array<FarmPlot | null> | null {
  if (!Array.isArray(value) || value.length !== 25) return null;
  const plots: Array<FarmPlot | null> = [];
  for (const plot of value) {
    if (plot === null) {
      plots.push(null);
      continue;
    }
    if (!isRecord(plot) || typeof plot.plantedAt !== 'number' || !Number.isFinite(plot.plantedAt)) {
      return null;
    }
    const cropId = plot.cropId === undefined
      ? 'carrot'
      : CROP_IDS.find((id) => id === plot.cropId);
    if (!cropId) return null;
    const wateredMs = isNonNegativeInteger(plot.wateredMs) ? plot.wateredMs : 0;
    plots.push({ cropId, plantedAt: plot.plantedAt, wateredMs });
  }
  return plots;
}

function normalizeFarm(value: unknown): FarmState | null {
  if (!isRecord(value)) return null;
  if (
    !isNonNegativeInteger(value.coins) ||
    !isNonNegativeInteger(value.xp) ||
    !isNonNegativeInteger(value.level) ||
    value.level < 1
  ) return null;

  const plots = readPlots(value.plots);
  if (!plots) return null;

  const legacySeeds = value.seeds;
  const seedsFallback = { ...initialFarm.seeds };
  const seeds = typeof legacySeeds === 'number'
    ? { ...seedsFallback, corn: 0, tomato: 0, carrot: legacySeeds, strawberry: 0 }
    : readCounts(legacySeeds, seedsFallback);
  if (!seeds) return null;

  const legacyInventory = isNonNegativeInteger(value.carrots) ? value.carrots : 0;
  const inventoryFallback = { ...initialFarm.inventory, carrot: legacyInventory };
  const inventory = value.inventory === undefined
    ? inventoryFallback
    : readCounts(value.inventory, inventoryFallback);
  if (!inventory) return null;

  const products = value.products === undefined
    ? { ...initialFarm.products }
    : readProducts(value.products);
  const animals = value.animals === undefined
    ? initialAnimals
    : readAnimals(value.animals);
  const clearedNodes = value.clearedNodes === undefined
    ? []
    : Array.isArray(value.clearedNodes) && value.clearedNodes.every((node) => typeof node === 'string')
      ? value.clearedNodes
      : null;
  const villageOrderClaimed = typeof value.villageOrderClaimed === 'boolean'
    ? value.villageOrderClaimed
    : false;
  if (!products || !animals || !clearedNodes) return null;

  return {
    coins: value.coins,
    energy: isNonNegativeInteger(value.energy) ? Math.min(100, value.energy) : initialFarm.energy,
    wood: isNonNegativeInteger(value.wood) ? value.wood : 0,
    stone: isNonNegativeInteger(value.stone) ? value.stone : 0,
    dayCount: isNonNegativeInteger(value.dayCount) ? Math.max(1, value.dayCount) : 1,
    clearedNodes,
    villageOrderClaimed,
    seeds,
    inventory,
    products,
    animals,
    xp: value.xp,
    level: value.level,
    plots,
  };
}

export async function loadFarm(): Promise<FarmState | null> {
  const saved = await AsyncStorage.getItem(FARM_STORAGE_KEY);
  if (saved === null) return null;

  const parsed: unknown = JSON.parse(saved);
  const farm = normalizeFarm(parsed);
  if (!farm) throw new Error('O arquivo salvo da fazenda está inválido.');
  return farm;
}

export async function saveFarm(farm: FarmState): Promise<void> {
  await AsyncStorage.setItem(FARM_STORAGE_KEY, JSON.stringify(farm));
}
