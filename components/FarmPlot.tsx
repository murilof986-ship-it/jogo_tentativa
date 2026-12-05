import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { FarmPlot as FarmPlotData } from '@/types/farm';
import { CROPS } from '@/utils/farmCatalog';
import { PixelSprite } from '@/components/PixelSprite';

type FarmPlotProps = {
  plot: FarmPlotData | null;
  now: number;
  left: number;
  top: number;
  onPress: () => void;
};

function FarmPlotComponent({ plot, now, left, top, onPress }: FarmPlotProps) {
  const crop = plot ? CROPS[plot.cropId] : null;
  const elapsed = plot ? now - plot.plantedAt + plot.wateredMs : 0;
  const ready = crop !== null && elapsed >= crop.growMs;
  const stage = crop ? Math.min(3, Math.floor((elapsed / crop.growMs) * 4)) : -1;
  const sprite = !plot ? 'seed' : stage <= 0 ? 'seed' : stage === 1 ? 'sprout' : plot.cropId;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={crop ? `${crop.name}, ${ready ? 'pronta para colher' : 'crescendo'}` : 'Canteiro vazio'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.plot,
        { left, top },
        ready && styles.readyPlot,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.soil, ready && styles.readySoil]}>
        <PixelSprite sprite={sprite} size={22} />
        {ready ? <Text style={styles.readyMark}>✦</Text> : null}
      </View>
      <Text style={styles.caption}>
        {!crop ? '+' : ready ? 'COLHER' : stage <= 0 ? 'SEMENTE' : stage === 1 ? 'BROTO' : 'CRESCE'}
      </Text>
    </Pressable>
  );
}

export const FarmPlot = memo(FarmPlotComponent);

const styles = StyleSheet.create({
  plot: { position: 'absolute', width: 31, height: 33, alignItems: 'center', justifyContent: 'center', backgroundColor: '#805638', borderWidth: 2, borderColor: '#61442F' },
  readyPlot: { backgroundColor: '#7CB15B', borderColor: '#D5B95E' },
  pressed: { opacity: 0.8, transform: [{ scale: 0.92 }] },
  soil: { width: 26, height: 25, alignItems: 'center', justifyContent: 'center', backgroundColor: '#986844', borderColor: '#B08152', borderWidth: 1 },
  readySoil: { backgroundColor: '#8ABF5D', borderColor: '#B4DA78' },
  readyMark: { position: 'absolute', right: 0, top: -3, color: '#FFF2A5', fontSize: 8, fontWeight: '900' },
  caption: { color: '#F6E8C5', fontSize: 5, fontWeight: '900', marginTop: 1 },
});
