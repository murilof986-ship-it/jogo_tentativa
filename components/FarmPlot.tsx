<<<<<<< Updated upstream
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
=======
import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
>>>>>>> Stashed changes

import type { FarmPlot as FarmPlotData } from '@/types/farm';
import { CROPS } from '@/utils/farmCatalog';
import { PixelSprite } from '@/components/PixelSprite';

type FarmPlotProps = {
  plot: FarmPlotData | null;
  now: number;
<<<<<<< Updated upstream
  left: number;
  top: number;
  onPress: () => void;
};

function FarmPlotComponent({ plot, now, left, top, onPress }: FarmPlotProps) {
=======
  onPress: (pageX: number, pageY: number) => void;
};

export function FarmPlot({ plot, now, onPress }: FarmPlotProps) {
  const [shimmer] = useState(() => new Animated.Value(0));
>>>>>>> Stashed changes
  const crop = plot ? CROPS[plot.cropId] : null;
  const elapsed = plot ? now - plot.plantedAt + plot.wateredMs : 0;
  const ready = crop !== null && elapsed >= crop.growMs;
  const stage = crop ? Math.min(3, Math.floor((elapsed / crop.growMs) * 4)) : -1;
  const sprite = !plot ? 'seed' : stage <= 0 ? 'seed' : stage === 1 ? 'sprout' : plot.cropId;

  useEffect(() => {
    if (!ready) return;
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 850, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 1100, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [ready, shimmer]);

  const glowOpacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.08, 0.42] });
  const cropScale = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.93, 1.08] });
  const tileColors: [string, string, string] = ready
    ? ['#B9E77C', '#83CC6D', '#67B96D']
    : crop
      ? ['#BC8B61', '#A97552', '#895A44']
      : ['#D7A477', '#B9845D', '#9E6B4E'];

  return (
    <Pressable
      accessibilityRole="button"
<<<<<<< Updated upstream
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
=======
      accessibilityLabel={crop ? `${crop.name}, ${ready ? 'pronta para colher' : 'crescendo'}` : 'Escolher semente para este canteiro'}
      onPress={(event: GestureResponderEvent) => {
        event.stopPropagation();
        onPress(event.nativeEvent.pageX, event.nativeEvent.pageY);
      }}
      style={({ pressed }) => [styles.plot, pressed && styles.pressed]}
    >
      <LinearGradient colors={tileColors} style={styles.tile}>
        <View style={[styles.soilRidge, ready && styles.readyRidge]} />
        <View style={styles.soilShine} />
        <View style={[styles.soilDot, styles.soilDotOne]} />
        <View style={[styles.soilDot, styles.soilDotTwo]} />
        {ready ? <Animated.View style={[styles.readyGlow, { opacity: glowOpacity }]} /> : null}
        <View style={[styles.cropBadge, !crop && styles.emptyBadge, ready && styles.readyBadge]}>
          <Animated.Text style={[styles.crop, !crop && styles.plus, ready && { transform: [{ scale: cropScale }] }]}>
            {cropEmoji}
          </Animated.Text>
        </View>
        <View style={[styles.labelPill, ready && styles.readyPill]}>
          <Text style={[styles.caption, ready && styles.readyCaption]}>
            {!crop ? 'PLANTAR' : ready ? 'COLHER!' : `${Math.max(0, Math.ceil((crop.growMs - elapsed) / 1000))}s`}
          </Text>
        </View>
      </LinearGradient>
>>>>>>> Stashed changes
    </Pressable>
  );
}

export const FarmPlot = memo(FarmPlotComponent);

const styles = StyleSheet.create({
<<<<<<< Updated upstream
  plot: { position: 'absolute', width: 31, height: 33, alignItems: 'center', justifyContent: 'center', backgroundColor: '#805638', borderWidth: 2, borderColor: '#61442F' },
  readyPlot: { backgroundColor: '#7CB15B', borderColor: '#D5B95E' },
  pressed: { opacity: 0.8, transform: [{ scale: 0.92 }] },
  soil: { width: 26, height: 25, alignItems: 'center', justifyContent: 'center', backgroundColor: '#986844', borderColor: '#B08152', borderWidth: 1 },
  readySoil: { backgroundColor: '#8ABF5D', borderColor: '#B4DA78' },
  readyMark: { position: 'absolute', right: 0, top: -3, color: '#FFF2A5', fontSize: 8, fontWeight: '900' },
  caption: { color: '#F6E8C5', fontSize: 5, fontWeight: '900', marginTop: 1 },
=======
  plot: { width: '18.5%', height: '17.5%', borderRadius: 15, backgroundColor: '#62BE58', borderWidth: 2, borderColor: '#F6E49A', padding: 2, shadowColor: '#365B32', shadowOpacity: 0.36, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, elevation: 5, overflow: 'hidden' },
  tile: { flex: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,249,210,0.65)' },
  soilRidge: { position: 'absolute', bottom: 3, left: '14%', right: '14%', height: 7, borderRadius: 9, backgroundColor: 'rgba(89,48,32,0.36)', borderTopWidth: 1, borderColor: 'rgba(255,211,148,0.7)' },
  readyRidge: { backgroundColor: 'rgba(52,127,56,0.24)' },
  soilShine: { position: 'absolute', top: 3, left: '17%', right: '17%', height: 2, borderRadius: 4, backgroundColor: 'rgba(255,245,205,0.72)' },
  soilDot: { position: 'absolute', width: 3, height: 3, borderRadius: 3, backgroundColor: 'rgba(255,226,179,0.7)' },
  soilDotOne: { left: '20%', bottom: '24%' },
  soilDotTwo: { right: '18%', bottom: '31%', width: 2, height: 2 },
  readyGlow: { position: 'absolute', top: 2, left: 3, right: 3, bottom: 2, borderRadius: 10, backgroundColor: '#FFF4A7' },
  cropBadge: { width: 34, height: 31, borderRadius: 17, backgroundColor: 'rgba(255,248,222,0.9)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center', shadowColor: '#513E27', shadowOpacity: 0.22, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  emptyBadge: { backgroundColor: 'rgba(255,255,255,0.82)', borderColor: '#E8F6B7' },
  readyBadge: { backgroundColor: '#FFF1A8', borderColor: '#FFFCE5', borderWidth: 2 },
  labelPill: { minWidth: 33, paddingHorizontal: 5, paddingVertical: 2, marginTop: 2, borderRadius: 8, backgroundColor: 'rgba(77,47,34,0.62)', borderWidth: 1, borderColor: 'rgba(255,248,225,0.62)', alignItems: 'center' },
  readyPill: { backgroundColor: '#FFF4B8', borderColor: '#F4D369' },
  pressed: { opacity: 0.82, transform: [{ scale: 0.96 }] },
  crop: { fontSize: 19, textShadowColor: 'rgba(255,255,255,0.8)', textShadowRadius: 4 },
  plus: { color: '#459647', fontSize: 20, fontWeight: '900' },
  caption: { color: '#FFFDF3', fontSize: 7, letterSpacing: 0.2, fontWeight: '900' },
  readyCaption: { color: '#3D762E' },
>>>>>>> Stashed changes
});
