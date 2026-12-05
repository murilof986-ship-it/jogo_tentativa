import { Pressable, StyleSheet, Text } from 'react-native';

import type { FarmPlot as FarmPlotData } from '@/types/farm';
import { CROPS } from '@/utils/farmCatalog';

type FarmPlotProps = {
  plot: FarmPlotData | null;
  now: number;
  onPress: () => void;
};

export function FarmPlot({ plot, now, onPress }: FarmPlotProps) {
  const crop = plot ? CROPS[plot.cropId] : null;
  const elapsed = plot ? now - plot.plantedAt + plot.wateredMs : 0;
  const ready = crop !== null && elapsed >= crop.growMs;
  const stage = crop ? Math.min(3, Math.floor((elapsed / crop.growMs) * 4)) : -1;
  const cropEmoji = !crop
    ? '＋'
    : ready
      ? crop.emoji
      : stage === 0
        ? '🌰'
        : stage === 1
          ? '🌱'
          : stage === 2
            ? crop.emoji
            : `${crop.emoji}✨`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={crop ? `${crop.name}, ${ready ? 'pronta para colher' : 'crescendo'}` : 'Escolher semente para este canteiro'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.plot,
        ready && styles.readyPlot,
        !crop && styles.emptyPlot,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.crop, !crop && styles.plus]}>{cropEmoji}</Text>
      <Text style={styles.caption}>
        {!crop ? 'plantar' : ready ? 'colher' : `${Math.max(0, Math.ceil((crop.growMs - elapsed) / 1000))}s`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  plot: { width: '18.5%', height: '17.5%', backgroundColor: '#AD7951', borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#986A45' },
  emptyPlot: { backgroundColor: '#A87950', borderColor: '#C49965' },
  readyPlot: { backgroundColor: '#79B957', borderColor: '#5D9C46' },
  pressed: { opacity: 0.75, transform: [{ scale: 0.95 }] },
  crop: { fontSize: 20 },
  plus: { color: '#FFF3D7', fontSize: 18 },
  caption: { color: '#FFF8E9', fontSize: 7, fontWeight: '900', marginTop: 1 },
});
