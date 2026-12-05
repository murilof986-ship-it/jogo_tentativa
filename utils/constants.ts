import type { AnimalId, AnimalState, CropId, FarmState } from '@/types/farm';

export const CROP_IDS: CropId[] = ['corn', 'tomato', 'carrot', 'strawberry'];
export const ANIMAL_IDS: AnimalId[] = ['horse', 'chicken', 'pig', 'cow'];

export const initialAnimals: Record<AnimalId, AnimalState> = {
  horse: { hunger: 35, happiness: 82, energy: 76 },
  chicken: { hunger: 28, happiness: 88, energy: 91 },
  pig: { hunger: 42, happiness: 79, energy: 72 },
  cow: { hunger: 32, happiness: 85, energy: 80 },
};

export const initialFarm: FarmState = {
  coins: 30,
  energy: 100,
  wood: 0,
  stone: 0,
  dayCount: 1,
  clearedNodes: [],
  villageOrderClaimed: false,
  seeds: { corn: 3, tomato: 3, carrot: 3, strawberry: 3 },
  inventory: { corn: 0, tomato: 0, carrot: 0, strawberry: 0 },
  products: { horse: 0, chicken: 0, pig: 0, cow: 0 },
  animals: initialAnimals,
  xp: 0,
  level: 1,
  plots: Array.from({ length: 25 }, () => null),
};
