import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Animated, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type BuildingKind = 'home' | 'barn' | 'garden' | 'farm';

type FantasyBuildingProps = {
  kind: BuildingKind;
  label: string;
  isNight: boolean;
  onPosition?: (x: number, y: number, width: number, height: number) => void;
  style?: StyleProp<ViewStyle>;
};

const roofColors: Record<BuildingKind, string> = {
  home: '#DA83A7',
  barn: '#E07864',
  garden: '#8D76C5',
  farm: '#E3A44F',
};

const roofHighlights: Record<BuildingKind, string> = {
  home: '#F6B1C9',
  barn: '#FFAA85',
  garden: '#B9A6F0',
  farm: '#FFD26D',
};

export function FantasyBuilding({ kind, label, isNight, onPosition, style }: FantasyBuildingProps) {
  const [smoke] = useState(() => new Animated.Value(0));
  const buildingRef = useRef<ComponentRef<typeof View> | null>(null);
  const roofGradient: [string, string, string] = [roofHighlights[kind], roofColors[kind], '#A85E60'];
  const measureBuilding = () => {
    buildingRef.current?.measureInWindow((x, y, width, height) => {
      onPosition?.(x, y, width, height);
    });
  };

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(smoke, { toValue: 1, duration: 1800, useNativeDriver: true }),
        Animated.timing(smoke, { toValue: 0, duration: 100, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [smoke]);

  const smokeY = smoke.interpolate({ inputRange: [0, 1], outputRange: [1, -12] });
  const smokeOpacity = smoke.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 0.7, 0] });

  return (
    <View ref={buildingRef} onLayout={onPosition ? measureBuilding : undefined} style={[styles.buildingCard, style]}>
      <View style={styles.structure}>
        <LinearGradient
          colors={roofGradient}
          style={styles.roof}
        >
          <View style={styles.roofShine} />
        </LinearGradient>
        <View style={[styles.roofTrim, { backgroundColor: roofColors[kind] }]} />
        <View style={styles.chimney} />
        {kind !== 'garden' ? (
          <Animated.View style={[styles.smoke, { opacity: smokeOpacity, transform: [{ translateY: smokeY }] }]} />
        ) : null}
        <LinearGradient
          colors={kind === 'barn' ? ['#F3CB91', '#CF9367'] : ['#FFE0A7', '#E3B77D']}
          style={styles.walls}
        >
          <View style={[styles.window, isNight && styles.windowLit]}>
            {isNight ? <View style={styles.windowGlow} /> : null}
          </View>
          <View style={styles.door} />
          <View style={[styles.window, isNight && styles.windowLit]}>
            {isNight ? <View style={styles.windowGlow} /> : null}
          </View>
        </LinearGradient>
        <View style={styles.flowerBox}>
          <Text style={styles.flowerText}>✿　✿</Text>
        </View>
        <View style={styles.step} />
        <View style={styles.shadow} />
      </View>
      <Text numberOfLines={1} style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  buildingCard: { width: '23%', height: 59, alignItems: 'center', justifyContent: 'flex-start' },
  structure: { position: 'relative', width: 52, height: 43, alignItems: 'center' },
  roof: { position: 'absolute', top: 3, left: 7, width: 38, height: 12, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderWidth: 2, borderColor: '#A85E60', overflow: 'hidden' },
  roofShine: { position: 'absolute', top: 1, left: 6, right: 6, height: 3, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.65)' },
  roofTrim: { position: 'absolute', top: 12, left: 2, width: 48, height: 5, borderRadius: 4, borderWidth: 1, borderColor: '#AB6555' },
  chimney: { position: 'absolute', right: 7, top: 0, width: 7, height: 12, backgroundColor: '#C58069', borderWidth: 1, borderColor: '#9F6655' },
  smoke: { position: 'absolute', right: 5, top: -5, width: 7, height: 8, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.82)' },
  walls: { position: 'absolute', top: 16, left: 7, width: 38, height: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', borderWidth: 2, borderColor: '#A97152', borderBottomWidth: 3 },
  window: { width: 8, height: 8, backgroundColor: '#9FD8E0', borderWidth: 1, borderColor: '#95664A' },
  windowLit: { backgroundColor: '#FFE89A', borderColor: '#FFF4C7' },
  windowGlow: { position: 'absolute', top: -3, left: -3, right: -3, bottom: -3, backgroundColor: 'rgba(255,215,119,0.3)' },
  door: { alignSelf: 'flex-end', width: 9, height: 14, backgroundColor: '#9C6849', borderWidth: 1, borderColor: '#80543D' },
  flowerBox: { position: 'absolute', left: 8, bottom: 3, width: 36, height: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: '#9B6B4E', borderWidth: 1, borderColor: '#7E533F' },
  flowerText: { color: '#FFD68E', fontSize: 5, lineHeight: 6 },
  step: { position: 'absolute', bottom: 0, width: 16, height: 3, backgroundColor: '#B99164' },
  shadow: { position: 'absolute', bottom: -2, width: 43, height: 4, borderRadius: 6, backgroundColor: 'rgba(49,91,49,0.2)', zIndex: -1 },
  label: { color: '#385B45', fontSize: 7, fontWeight: '900', textShadowColor: 'rgba(255,255,255,0.78)', textShadowRadius: 4, marginTop: 1 },
});
