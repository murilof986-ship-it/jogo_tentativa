import type { MathQuestion, Operation } from '@/types/farm';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function questionFor(operation: Operation, maxValue: number): MathQuestion {
  if (operation === 'addition') {
    const first = randomInt(1, maxValue - 1);
    const second = randomInt(1, maxValue - first);
    return { prompt: `${first} + ${second} = ?`, answer: first + second };
  }
  if (operation === 'subtraction') {
    const first = randomInt(2, maxValue);
    const second = randomInt(1, first);
    return { prompt: `${first} − ${second} = ?`, answer: first - second };
  }
  if (operation === 'multiplication') {
    const factorMax = Math.max(2, Math.min(12, Math.floor(Math.sqrt(maxValue))));
    const first = randomInt(2, factorMax);
    const second = randomInt(2, factorMax);
    return { prompt: `${first} × ${second} = ?`, answer: first * second };
  }

  const divisor = randomInt(2, Math.max(2, Math.min(10, Math.floor(Math.sqrt(maxValue)))));
  const answer = randomInt(2, Math.max(2, Math.floor(maxValue / divisor)));
  return { prompt: `${answer * divisor} ÷ ${divisor} = ?`, answer };
}

export function generateMathQuestion(level: number, operation: Operation = 'addition'): MathQuestion {
  const maxValue = level <= 1 ? 10 : level === 2 ? 20 : Math.min(100, 20 + (level - 2) * 10);
  return questionFor(operation, maxValue);
}
