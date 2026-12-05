import { useCallback, useEffect, useRef } from 'react';
import { createAudioPlayer } from 'expo-audio';

import type { AnimalId } from '@/types/farm';

export type FarmSound = AnimalId | 'plant' | 'harvest';

const soundSources: Record<FarmSound, number> = {
  horse: require('../assets/sounds/horse.wav'),
  chicken: require('../assets/sounds/chicken.wav'),
  pig: require('../assets/sounds/pig.wav'),
  cow: require('../assets/sounds/cow.wav'),
  plant: require('../assets/sounds/plant.wav'),
  harvest: require('../assets/sounds/harvest.wav'),
};

type FarmAudioPlayer = ReturnType<typeof createAudioPlayer>;

export function useFarmSounds() {
  const playerRef = useRef<FarmAudioPlayer | null>(null);

  useEffect(() => () => {
    playerRef.current?.release();
    playerRef.current = null;
  }, []);

  return useCallback(async (sound: FarmSound) => {
    const player = playerRef.current;
    if (player) {
      player.pause();
      player.replace(soundSources[sound]);
    } else {
      playerRef.current = createAudioPlayer(soundSources[sound]);
    }

    const activePlayer = playerRef.current;
    if (!activePlayer) throw new Error('O player de áudio não foi inicializado.');
    await activePlayer.seekTo(0);
    activePlayer.play();
  }, []);
}
