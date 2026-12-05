import { useEffect, useRef, useState } from 'react';

import { loadFarm, saveFarm } from '@/storage/database';
import type { AnimalId, CropId, FarmState } from '@/types/farm';
import { initialFarm } from '@/utils/constants';
import { ANIMALS, CROPS } from '@/utils/farmCatalog';

const GROWTH_TIME_MS = 20_000;

function withXp(farm: FarmState, amount: number): Pick<FarmState, 'xp' | 'level'> {
  const xp = farm.xp + amount;
  return { xp, level: Math.floor(xp / 20) + 1 };
}

export function useFarm() {
  const [farm, setFarm] = useState<FarmState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now());
  const saleLock = useRef(false);

  useEffect(() => {
    let active = true;
    loadFarm()
      .then((savedFarm) => {
        if (active) setFarm(savedFarm ?? initialFarm);
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Erro ao carregar os dados.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    const timer = setInterval(() => {
      setFarm((current) => {
        if (!current) return current;
        const animals = { ...current.animals };
        let changed = false;
        for (const id of Object.keys(animals) as AnimalId[]) {
          const animal = animals[id];
          if (animal.hunger < 100 || animal.happiness > 0 || animal.energy < 100) {
            animals[id] = {
              hunger: Math.min(100, animal.hunger + 6),
              happiness: Math.max(0, animal.happiness - 1),
              energy: Math.min(100, animal.energy + 2),
            };
            changed = true;
          }
        }
        return changed ? { ...current, animals } : current;
      });
    }, 45_000);
    return () => clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    if (loading || !farm) return;
    saveFarm(farm).catch((saveError: unknown) => {
      setError(saveError instanceof Error ? saveError.message : 'Erro ao salvar os dados.');
    });
  }, [farm, loading]);

  useEffect(() => {
    if (farm) saleLock.current = false;
  }, [farm]);

  const plant = (index: number, cropId: CropId) => {
    setFarm((current) => {
      if (!current || current.seeds[cropId] < 1 || current.plots[index] !== null) return current;
      const plots = [...current.plots];
      plots[index] = { cropId, plantedAt: Date.now(), wateredMs: 0 };
      return {
        ...current,
        seeds: { ...current.seeds, [cropId]: current.seeds[cropId] - 1 },
        plots,
        ...withXp(current, 2),
      };
    });
  };

  const water = (index: number) => {
    setFarm((current) => {
      if (!current) return current;
      const plot = current.plots[index];
      if (!plot || Date.now() - plot.plantedAt + plot.wateredMs >= GROWTH_TIME_MS + 15_000) {
        return current;
      }
      const plots = [...current.plots];
      plots[index] = { ...plot, wateredMs: Math.min(15_000, plot.wateredMs + 6_000) };
      return { ...current, plots, ...withXp(current, 1) };
    });
  };

  const harvest = (index: number) => {
    setFarm((current) => {
      if (!current) return current;
      const plot = current.plots[index];
      if (!plot || Date.now() - plot.plantedAt + plot.wateredMs < GROWTH_TIME_MS) return current;
      const crop = CROPS[plot.cropId];
      const plots = [...current.plots];
      plots[index] = null;
      return {
        ...current,
        plots,
        inventory: { ...current.inventory, [plot.cropId]: current.inventory[plot.cropId] + 1 },
        ...withXp(current, 5),
      };
    });
  };

  const buySeeds = (cropId: CropId) => {
    setFarm((current) => {
      if (!current || current.coins < 10) return current;
      return {
        ...current,
        coins: current.coins - 10,
        seeds: { ...current.seeds, [cropId]: current.seeds[cropId] + 5 },
      };
    });
  };

  const feedAnimal = (animalId: AnimalId) => {
    setFarm((current) => {
      if (!current) return current;
      const animal = current.animals[animalId];
      return {
        ...current,
        animals: {
          ...current.animals,
          [animalId]: {
            hunger: Math.max(0, animal.hunger - 45),
            happiness: Math.min(100, animal.happiness + 15),
            energy: Math.min(100, animal.energy + 8),
          },
        },
        ...withXp(current, 2),
      };
    });
  };

  const collectAnimal = (animalId: AnimalId) => {
    setFarm((current) => {
      if (!current) return current;
      const animal = current.animals[animalId];
      if (animal.hunger >= 90) return current;
      return {
        ...current,
        products: { ...current.products, [animalId]: current.products[animalId] + 1 },
        ...withXp(current, 3),
      };
    });
  };

  const sellProducts = () => {
    if (!farm || saleLock.current) return 0;
    let earned = 0;
    for (const cropId of Object.keys(CROPS) as CropId[]) {
      if (farm) earned += farm.inventory[cropId] * CROPS[cropId].sellPrice;
    }
    for (const animalId of Object.keys(ANIMALS) as AnimalId[]) {
      if (farm) earned += farm.products[animalId] * ANIMALS[animalId].reward;
    }
    if (earned === 0) return 0;

    saleLock.current = true;
    setFarm((current) => {
      if (!current) return current;
      return {
        ...current,
        coins: current.coins + earned,
        inventory: { corn: 0, tomato: 0, carrot: 0, strawberry: 0 },
        products: { horse: 0, chicken: 0, pig: 0, cow: 0 },
      };
    });
    return earned;
  };

  return { farm, now, loading, error, plant, water, harvest, buySeeds, feedAnimal, collectAnimal, sellProducts };
}
