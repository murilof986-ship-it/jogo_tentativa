import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { FarmPlot as FarmPlotData } from '@/types/farm';

const GROWTH_TIME_MS = 20_000;

type FarmPlotProps = {
  plot: FarmPlotData | null;
  now: number;
  onPress: () => void;
};

export function FarmPlot({ plot, now, onPress }: FarmPlotProps) {
  const elapsed = plot ? now - plot.plantedAt : 0;
  const ready = plot !== null && elapsed >= GROWTH_TIME_MS;
  const stage = plot ? Math.min(3, Math.floor((elapsed / GROWTH_TIME_MS) * 3)) : 0;
  const cropEmoji = ready ? '🥕' : stage === 0 ? '🌱' : stage === 1 ? '🌿' : '🥬';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={plot ? (ready ? 'Colher cenoura' : 'Cenoura crescendo') : 'Canteiro vazio'}
      onPress={onPress}
      style={({ pressed }) => [styles.plot, ready && styles.readyPlot, pressed && styles.pressed]}
    >
      {plot ? (
        <>
          <Text style={styles.crop}>{cropEmoji}</Text>
          <Text style={styles.caption}>{ready ? 'colher!' : 'crescendo'}</Text>
        </>
      ) : (
        <>
          <View style={styles.emptyCircle}>
            <Text style={styles.plus}>＋</Text>
          </View>
          <Text style={styles.caption}>plantar</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  plot: { width: '18%', aspectRatio: 0.92, backgroundColor: '#C79565', borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#AE8055' },
  readyPlot: { backgroundColor: '#8CC979', borderColor: '#71B768' },
  pressed: { opacity: 0.75, transform: [{ scale: 0.96 }] },
  crop: { fontSize: 24 },
  caption: { color: '#FFF8E9', fontSize: 7, fontWeight: '900', marginTop: 2 },
  emptyCircle: { width: 21, height: 21, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  plus: { color: '#FFF7E7', fontSize: 15, lineHeight: 19 },
});
