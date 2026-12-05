export type FarmPlot = {
  plantedAt: number;
};

export type FarmState = {
  coins: number;
  seeds: number;
  carrots: number;
  xp: number;
  level: number;
  plots: Array<FarmPlot | null>;
};

export type MathQuestion = {
  prompt: string;
  answer: number;
};
