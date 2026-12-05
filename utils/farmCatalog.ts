import type { AnimalId, CropId, Operation } from '@/types/farm';

export const CROPS: Record<CropId, {
  name: string;
  emoji: string;
  operation: Operation;
  growMs: number;
  sellPrice: number;
}> = {
  corn: { name: 'Milho', emoji: '🌽', operation: 'addition', growMs: 180_000, sellPrice: 12 },
  tomato: { name: 'Tomate', emoji: '🍅', operation: 'subtraction', growMs: 150_000, sellPrice: 10 },
  carrot: { name: 'Cenoura', emoji: '🥕', operation: 'multiplication', growMs: 120_000, sellPrice: 10 },
  strawberry: { name: 'Morango', emoji: '🍓', operation: 'division', growMs: 240_000, sellPrice: 15 },
};

export const ANIMALS: Record<AnimalId, {
  name: string;
  emoji: string;
  building: string;
  operation: Operation;
  product: string;
  reward: number;
}> = {
  horse: { name: 'Cavalo', emoji: '🐴', building: 'Estábulo', operation: 'addition', product: 'ferradura', reward: 8 },
  chicken: { name: 'Galinha', emoji: '🐔', building: 'Galinheiro', operation: 'subtraction', product: 'ovo', reward: 5 },
  pig: { name: 'Porco', emoji: '🐷', building: 'Chiqueiro', operation: 'multiplication', product: 'trufa', reward: 7 },
  cow: { name: 'Vaca', emoji: '🐄', building: 'Curral', operation: 'division', product: 'leite', reward: 6 },
};
