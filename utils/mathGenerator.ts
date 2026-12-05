import type { MathQuestion } from '@/types/farm';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function addition(maxTotal: number): MathQuestion {
  const first = randomInt(1, maxTotal - 1);
  const second = randomInt(1, maxTotal - first);
  return { prompt: `${first} + ${second} = ?`, answer: first + second };
}

function subtraction(maxNumber: number): MathQuestion {
  const first = randomInt(2, maxNumber);
  const second = randomInt(1, first);
  return { prompt: `${first} − ${second} = ?`, answer: first - second };
}

function multiplication(): MathQuestion {
  const first = randomInt(2, 5);
  const second = randomInt(2, 5);
  return { prompt: `${first} × ${second} = ?`, answer: first * second };
}

function division(): MathQuestion {
  const answer = randomInt(2, 10);
  const divisor = randomInt(2, 5);
  return { prompt: `${answer * divisor} ÷ ${divisor} = ?`, answer };
}

function storyProblem(): MathQuestion {
  const operation = randomInt(0, 3);

  if (operation === 0) {
    const first = randomInt(2, 10);
    const second = randomInt(1, 10);
    return {
      prompt: `Há ${first} cenouras. Você colheu mais ${second}. Quantas tem?`,
      answer: first + second,
    };
  }
  if (operation === 1) {
    const first = randomInt(5, 20);
    const second = randomInt(1, first);
    return {
      prompt: `Você tinha ${first} cenouras e vendeu ${second}. Quantas sobraram?`,
      answer: first - second,
    };
  }
  if (operation === 2) {
    const baskets = randomInt(2, 5);
    const carrotsPerBasket = randomInt(2, 5);
    return {
      prompt: `Há ${baskets} cestos com ${carrotsPerBasket} cenouras cada. Quantas ao todo?`,
      answer: baskets * carrotsPerBasket,
    };
  }

  const baskets = randomInt(2, 5);
  const carrotsPerBasket = randomInt(2, 5);
  return {
    prompt: `${baskets * carrotsPerBasket} cenouras divididas em ${baskets} cestos. Quantas em cada?`,
    answer: carrotsPerBasket,
  };
}

export function generateMathQuestion(level: number): MathQuestion {
  if (level <= 1) return addition(10);
  if (level === 2) return addition(20);
  if (level === 3) return subtraction(20);
  if (level === 4) return multiplication();
  if (level === 5) return division();

  return storyProblem();
}
