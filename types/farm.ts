export type CropId = 'corn' | 'tomato' | 'carrot' | 'strawberry';
export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division';
export type AnimalId = 'horse' | 'chicken' | 'pig' | 'cow';

export type FarmPlot = {
  cropId: CropId;
  plantedAt: number;
  wateredMs: number;
};

export type AnimalState = {
  hunger: number;
  happiness: number;
  energy: number;
};

export type FarmState = {
  coins: number;
  energy: number;
  wood: number;
  stone: number;
  dayCount: number;
  clearedNodes: string[];
  villageOrderClaimed: boolean;
  seeds: Record<CropId, number>;
  inventory: Record<CropId, number>;
  products: Record<AnimalId, number>;
  animals: Record<AnimalId, AnimalState>;
  xp: number;
  level: number;
  plots: Array<FarmPlot | null>;
};

export type MathQuestion = {
  prompt: string;
  answer: number;
};
