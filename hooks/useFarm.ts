import { useEffect, useState } from 'react';

import { loadFarm, saveFarm } from '@/storage/database';
import type { FarmState } from '@/types/farm';
import { initialFarm } from '@/utils/constants';

const GROWTH_TIME_MS = 20_000;

export function useFarm() {
  const [farm, setFarm] = useState<FarmState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now());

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
    if (loading || !farm) return;
    saveFarm(farm).catch((saveError: unknown) => {
      setError(saveError instanceof Error ? saveError.message : 'Erro ao salvar os dados.');
    });
  }, [farm, loading]);

  const plant = (index: number) => {
    setFarm((current) => {
      if (!current || current.seeds < 1 || current.plots[index] !== null) return current;
      const plots = [...current.plots];
      plots[index] = { plantedAt: Date.now() };
      return { ...current, seeds: current.seeds - 1, plots };
    });
  };

  const harvest = (index: number) => {
    setFarm((current) => {
      if (!current) return current;
      const plot = current.plots[index];
      if (!plot || Date.now() - plot.plantedAt < GROWTH_TIME_MS) return current;
      const plots = [...current.plots];
      plots[index] = null;
      const xp = current.xp + 5;
      return { ...current, plots, carrots: current.carrots + 1, xp, level: Math.floor(xp / 20) + 1 };
    });
  };

  const buySeeds = () => {
    setFarm((current) => {
      if (!current || current.coins < 10) return current;
      return { ...current, coins: current.coins - 10, seeds: current.seeds + 5 };
    });
  };

  const sellCarrots = () => {
    if (!farm || farm.carrots < 1) return 0;
    const sold = farm.carrots;
    setFarm((current) => (
      current ? { ...current, carrots: 0, coins: current.coins + sold * 10 } : current
    ));
    return sold;
  };

  return { farm, now, loading, error, plant, harvest, buySeeds, sellCarrots };
}
