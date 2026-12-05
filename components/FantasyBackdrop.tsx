import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export type VisualSeason = 'spring' | 'summer' | 'autumn' | 'winter';

type FantasyBackdropProps = {
  hour: number;
  isNight: boolean;
  rainy: boolean;
  season: VisualSeason;
};

const sparklePositions = [
  { left: 9, top: 37, color: '#FFF3A7', symbol: '✦' },
  { left: 22, top: 52, color: '#F8BEEA', symbol: '✧' },
  { left: 38, top: 43, color: '#D5F6A2', symbol: '✦' },
  { left: 57, top: 54, color: '#FFE7A0', symbol: '✧' },
  { left: 76, top: 39, color: '#B9F0E9', symbol: '✦' },
  { left: 91, top: 60, color: '#E4C9FF', symbol: '✧' },
];

function Sparkle({
  left,
  top,
  color,
  symbol,
  delay,
}: {
  left: number;
  top: number;
  color: string;
  symbol: string;
  delay: number;
}) {
  const [glow] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(glow, { toValue: 1, duration: 850, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0, duration: 1250, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [delay, glow]);

  const scale = glow.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1.2] });

  return (
    <Animated.Text
      pointerEvents="none"
      style={[
        styles.sparkle,
        { left: `${left}%`, top: `${top}%`, color, opacity: glow, transform: [{ scale }] },
      ]}
    >
      {symbol}
    </Animated.Text>
  );
}

function FloatingCloud({ left, top, delay }: { left: string; top: string; delay: number }) {
  const [drift] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(drift, { toValue: 1, duration: 9000, useNativeDriver: true }),
        Animated.timing(drift, { toValue: 0, duration: 9000, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [delay, drift]);

  const translateX = drift.interpolate({ inputRange: [0, 1], outputRange: [-9, 15] });

  return (
    <Animated.View pointerEvents="none" style={[styles.cloud, { left, top, transform: [{ translateX }] }]}>
      <View style={styles.cloudPuffLeft} />
      <View style={styles.cloudPuffCenter} />
      <View style={styles.cloudPuffRight} />
      <View style={styles.cloudBase} />
      <View style={styles.cloudShine} />
    </Animated.View>
  );
}

function FloatingButterfly({ left, top, delay }: { left: string; top: string; delay: number }) {
  const [flight] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(Animated.sequence([
      Animated.delay(delay),
      Animated.timing(flight, { toValue: 1, duration: 2800, useNativeDriver: true }),
      Animated.timing(flight, { toValue: 0, duration: 2800, useNativeDriver: true }),
    ]));
    animation.start();
    return () => animation.stop();
  }, [delay, flight]);

  return (
    <Animated.Text pointerEvents="none" style={[styles.butterfly, {
      left, top,
      transform: [
        { translateX: flight.interpolate({ inputRange: [0, 1], outputRange: [-24, 31] }) },
        { translateY: flight.interpolate({ inputRange: [0, 0.5, 1], outputRange: [3, -14, 4] }) },
        { rotate: flight.interpolate({ inputRange: [0, 0.5, 1], outputRange: ['-8deg', '8deg', '-5deg'] }) },
      ],
    }]}>🦋</Animated.Text>
  );
}

function EnchantedTree({
  left,
  top,
  scale,
  leaves,
  blossoms,
  fruit,
}: {
  left: string;
  top: string;
  scale: number;
  leaves: string;
  blossoms: string;
  fruit: string;
}) {
  const [sway] = useState(() => new Animated.Value(0));
  const crownColors: [string, string, string] = ['#A8ED79', leaves, '#328F4D'];

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(sway, { toValue: 1, duration: 1900, useNativeDriver: true }),
        Animated.timing(sway, { toValue: 0, duration: 1900, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [sway]);

  const rotate = sway.interpolate({ inputRange: [0, 1], outputRange: ['-1.5deg', '1.5deg'] });

  return (
    <View pointerEvents="none" style={[styles.tree, { left, top, transform: [{ scale }] }]}>
      <View style={styles.treeShadow} />
      <LinearGradient colors={['#C68A59', '#986044', '#754A39']} style={styles.treeTrunk} />
      <Animated.View style={[styles.treeCrown, { transform: [{ rotate }] }]}>
        <LinearGradient colors={crownColors} style={styles.crownCenter} />
        <View style={[styles.crownLeft, { backgroundColor: leaves }]} />
        <View style={[styles.crownRight, { backgroundColor: leaves }]} />
        <View style={[styles.crownTop, { backgroundColor: leaves }]} />
        <View style={[styles.crownHighlight, { backgroundColor: blossoms }]} />
        <View style={[styles.crownFruitOne, { backgroundColor: fruit }]} />
        <View style={[styles.crownFruitTwo, { backgroundColor: fruit }]} />
        <View style={[styles.crownFruitThree, { backgroundColor: fruit }]} />
        <View style={styles.crownGlint}><Text style={styles.glintText}>✦</Text></View>
      </Animated.View>
    </View>
  );
}

function FlowerPatch({ left, top, color }: { left: string; top: string; color: string }) {
  return (
    <View pointerEvents="none" style={[styles.flowerPatch, { left, top }]}>
      {[0, 1, 2].map((index) => (
        <View key={index} style={[styles.flowerStem, { left: index * 14, height: 9 + (index % 2) * 4 }]}>
          <View style={[styles.flowerHead, { backgroundColor: color, top: -5 }]} />
          <View style={styles.flowerLeaf} />
        </View>
      ))}
    </View>
  );
}

function RainSheet() {
  return (
    <View pointerEvents="none" style={styles.rainSheet}>
      {Array.from({ length: 11 }, (_, index) => (
        <Text
          key={index}
          style={[
            styles.raindrop,
            { left: `${(index * 19) % 100}%`, top: `${(index * 31) % 90}%`, opacity: 0.22 + (index % 3) * 0.08 },
          ]}
        >
          ╱
        </Text>
      ))}
    </View>
  );
}

export function FantasyBackdrop({ hour, isNight, rainy, season }: FantasyBackdropProps) {
  const [showRainbow, setShowRainbow] = useState(false);
  const [waterMotion] = useState(() => new Animated.Value(0));
  const [fishMotion] = useState(() => new Animated.Value(0));
  const wasRaining = useRef(false);
  const rainbowTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDawnOrDusk = !isNight && (hour < 8 || hour >= 17);
  const isWinter = season === 'winter';
  const leafColor = season === 'autumn' ? '#D98943' : isWinter ? '#79A99A' : '#479A63';
  const blossomColor = season === 'autumn' ? '#F3B464' : isWinter ? '#D9F2F4' : '#F6A6D2';
  const fruitColor = season === 'autumn' ? '#F6AD3B' : isWinter ? '#E6F7F1' : '#F26E67';

  useEffect(() => {
    if (rainy) {
      wasRaining.current = true;
      if (rainbowTimer.current) clearTimeout(rainbowTimer.current);
      return;
    }

    if (wasRaining.current) {
      wasRaining.current = false;
      rainbowTimer.current = setTimeout(() => {
        setShowRainbow(true);
        rainbowTimer.current = setTimeout(() => setShowRainbow(false), 18_000);
      }, 50);
    }
  }, [rainy]);

  useEffect(() => () => {
    if (rainbowTimer.current) clearTimeout(rainbowTimer.current);
  }, []);

  useEffect(() => {
    const water = Animated.loop(Animated.sequence([
      Animated.timing(waterMotion, { toValue: 1, duration: 1450, useNativeDriver: true }),
      Animated.timing(waterMotion, { toValue: 0, duration: 1450, useNativeDriver: true }),
    ]));
    const fish = Animated.loop(Animated.sequence([
      Animated.timing(fishMotion, { toValue: 1, duration: 2100, useNativeDriver: true }),
      Animated.timing(fishMotion, { toValue: 0, duration: 2100, useNativeDriver: true }),
    ]));
    water.start();
    fish.start();
    return () => { water.stop(); fish.stop(); };
  }, [fishMotion, waterMotion]);

  const skyColors: [string, string, string] = rainy
    ? ['#A6D0E0', '#D6EBDD', '#EAF0C3']
    : isNight
      ? ['#446B9A', '#8CAFC0', '#B5D9A5']
      : isDawnOrDusk
        ? ['#77C9E8', '#F6C594', '#CBE88E']
        : season === 'winter'
          ? ['#87D9EF', '#DAF1EF', '#E4EFCB']
          : ['#57C8F0', '#B4F0D8', '#FFE99D'];
  const groundColors: [string, string, string] = rainy
    ? ['#78B77C', '#9BCF82', '#6CAC6D']
    : isWinter
      ? ['#B7D9BE', '#D5E8C0', '#88BA83']
      : season === 'autumn'
        ? ['#92C86D', '#B2CF70', '#7DB963']
        : ['#8BD65B', '#A8E36A', '#68B948'];

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={[skyColors[0], skyColors[1], skyColors[2], groundColors[0]]}
        locations={[0, 0.32, 0.4, 0.43]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={[groundColors[0], groundColors[1], groundColors[2]]}
        locations={[0, 0.55, 1]}
        style={styles.ground}
      />

      <View style={[styles.hill, styles.hillFar]} />
      <View style={[styles.hill, styles.hillNear]} />
      <View style={[styles.horizonGlow, isNight && styles.horizonGlowNight]} />

      {isNight ? (
        <>
          <View style={styles.moonGlow} />
          <View style={styles.moon}>
            <View style={styles.moonCutout} />
          </View>
        </>
      ) : (
        <>
          <View style={[styles.sunGlow, rainy && styles.sunGlowRain]} />
          <View style={[styles.sun, rainy && styles.sunRain]} />
        </>
      )}

      {!isNight && !rainy ? (
        <>
          <FloatingCloud left="9%" top="13%" delay={0} />
          <FloatingCloud left="48%" top="8%" delay={1200} />
          <FloatingCloud left="78%" top="19%" delay={2200} />
        </>
      ) : null}

      {showRainbow && !rainy && !isNight ? <View style={styles.rainbow}><View style={styles.rainbowInner} /></View> : null}

      <View style={styles.pond}>
        <LinearGradient colors={['#9EE9E7', '#48B7C7', '#55A9B6']} style={StyleSheet.absoluteFill} />
        <View style={styles.pondShine} />
        <Animated.View style={[styles.pondRipple, { opacity: waterMotion.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0.9] }), transform: [{ scaleX: waterMotion.interpolate({ inputRange: [0, 1], outputRange: [0.72, 1.18] }) }] }]} />
        <Animated.Text style={[styles.pondFish, { transform: [{ translateY: fishMotion.interpolate({ inputRange: [0, 1], outputRange: [1, -4] }) }] }]}>🐟</Animated.Text>
        <Text style={styles.pondLily}>✿</Text>
      </View>

      <EnchantedTree left="1%" top="42%" scale={0.92} leaves={leafColor} blossoms={blossomColor} fruit={fruitColor} />
      <EnchantedTree left="21%" top="36%" scale={0.67} leaves="#58B965" blossoms={blossomColor} fruit={fruitColor} />
      <EnchantedTree left="78%" top="39%" scale={0.78} leaves={leafColor} blossoms={blossomColor} fruit={fruitColor} />
      <EnchantedTree left="91%" top="47%" scale={0.94} leaves="#55B66A" blossoms={blossomColor} fruit={fruitColor} />

      <FlowerPatch left="4%" top="75%" color={blossomColor} />
      <FlowerPatch left="27%" top="88%" color="#F6D878" />
      <FlowerPatch left="67%" top="82%" color="#D8B0F0" />
      <FlowerPatch left="87%" top="77%" color="#F7A6B6" />
      {!isNight ? <>
        <FloatingButterfly left="37%" top="69%" delay={0} />
        <FloatingButterfly left="64%" top="77%" delay={900} />
        <FloatingButterfly left="82%" top="60%" delay={1800} />
      </> : null}
      <View pointerEvents="none" style={styles.mushroom}><Text style={styles.mushroomCap}>🍄</Text><View style={styles.mushroomGlow} /></View>

      {!isNight && !rainy
        ? sparklePositions.slice(0, 4).map((sparkle, index) => <Sparkle key={index} {...sparkle} delay={index * 280} />)
        : null}
      {isNight
        ? sparklePositions.map((sparkle, index) => <Sparkle key={index} {...sparkle} delay={index * 190} />)
        : null}

      {rainy ? <RainSheet /> : isWinter ? <View pointerEvents="none" style={styles.snow}><Text>❄　　✧　❄　　❄　　✧　❄</Text></View> : null}
      {isNight ? <View pointerEvents="none" style={styles.lanternGlow} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  ground: { position: 'absolute', top: '39%', right: 0, bottom: 0, left: 0 },
  hill: { position: 'absolute', top: '31%', height: '17%', width: '70%', borderRadius: 999 },
  hillFar: { left: '-17%', backgroundColor: 'rgba(156,220,128,0.72)' },
  hillNear: { right: '-20%', top: '34%', backgroundColor: 'rgba(117,203,103,0.78)' },
  horizonGlow: { position: 'absolute', top: '38%', right: 0, left: 0, height: 12, backgroundColor: 'rgba(255,238,167,0.32)' },
  horizonGlowNight: { backgroundColor: 'rgba(205,226,240,0.23)' },
  sunGlow: { position: 'absolute', right: '10%', top: '7%', width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,224,124,0.19)' },
  sunGlowRain: { backgroundColor: 'rgba(255,245,197,0.12)' },
  sun: { position: 'absolute', right: '13%', top: '11%', width: 46, height: 46, borderRadius: 23, backgroundColor: '#FFE78B', borderWidth: 3, borderColor: 'rgba(255,255,255,0.55)' },
  sunRain: { backgroundColor: '#F8E8B4' },
  moonGlow: { position: 'absolute', right: '13%', top: '8%', width: 78, height: 78, borderRadius: 39, backgroundColor: 'rgba(227,245,255,0.15)' },
  moon: { position: 'absolute', right: '16%', top: '11%', width: 43, height: 43, borderRadius: 22, backgroundColor: '#FFF1B6' },
  moonCutout: { position: 'absolute', right: -5, top: -3, width: 38, height: 39, borderRadius: 20, backgroundColor: '#84AFC0' },
  cloud: { position: 'absolute', width: 83, height: 30, opacity: 0.82 },
  cloudPuffLeft: { position: 'absolute', left: 6, top: 10, width: 28, height: 18, borderRadius: 13, backgroundColor: '#FFFFFF' },
  cloudPuffCenter: { position: 'absolute', left: 24, top: 1, width: 35, height: 27, borderRadius: 18, backgroundColor: '#FFFFFF' },
  cloudPuffRight: { position: 'absolute', right: 4, top: 9, width: 30, height: 19, borderRadius: 14, backgroundColor: '#FFFFFF' },
  cloudBase: { position: 'absolute', left: 9, right: 7, bottom: 0, height: 15, borderRadius: 9, backgroundColor: '#FBFEF5' },
  cloudShine: { position: 'absolute', left: 23, top: 9, width: 22, height: 3, borderRadius: 2, backgroundColor: '#D9F3F4' },
  rainbow: { position: 'absolute', top: '19%', left: '50%', width: 195, height: 95, marginLeft: -97, borderTopLeftRadius: 100, borderTopRightRadius: 100, borderTopWidth: 13, borderTopColor: 'rgba(248,145,156,0.48)', borderLeftWidth: 13, borderLeftColor: 'rgba(246,202,108,0.3)', borderRightWidth: 13, borderRightColor: 'rgba(160,166,239,0.3)' },
  rainbowInner: { position: 'absolute', top: 7, left: 7, right: 7, bottom: -7, borderTopLeftRadius: 100, borderTopRightRadius: 100, borderTopWidth: 6, borderTopColor: 'rgba(255,226,139,0.42)' },
  pond: { position: 'absolute', right: 90, bottom: 80, width: 230, height: 160, borderRadius: 999, borderWidth: 4, borderColor: '#B7DC95', overflow: 'hidden', opacity: 0.92 },
  pondShine: { position: 'absolute', top: '24%', left: '16%', width: '48%', height: 4, borderRadius: 3, backgroundColor: 'rgba(240,255,229,0.8)' },
  pondRipple: { position: 'absolute', top: '56%', right: '13%', width: '35%', height: 8, borderRadius: 9, borderTopWidth: 2, borderColor: 'rgba(223,255,237,0.8)' },
  pondFish: { position: 'absolute', left: '42%', top: '52%', fontSize: 13 },
  pondLily: { position: 'absolute', right: '12%', bottom: '12%', color: '#F5AFC5', fontSize: 16 },
  tree: { position: 'absolute', width: 84, height: 104, zIndex: 0 },
  treeShadow: { position: 'absolute', left: 19, bottom: 2, width: 48, height: 9, borderRadius: 25, backgroundColor: 'rgba(56,105,66,0.18)' },
  treeTrunk: { position: 'absolute', left: 36, bottom: 7, width: 13, height: 42, borderRadius: 7, borderWidth: 2, borderColor: '#77513C', overflow: 'hidden' },
  treeCrown: { position: 'absolute', left: 5, top: 1, width: 76, height: 71 },
  crownCenter: { position: 'absolute', left: 16, top: 14, width: 48, height: 48, borderRadius: 27, borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)' },
  crownLeft: { position: 'absolute', left: 3, top: 26, width: 38, height: 37, borderRadius: 22, opacity: 0.94 },
  crownRight: { position: 'absolute', right: 2, top: 27, width: 38, height: 36, borderRadius: 22, opacity: 0.9 },
  crownTop: { position: 'absolute', left: 22, top: 2, width: 38, height: 34, borderRadius: 21, opacity: 0.9 },
  crownHighlight: { position: 'absolute', left: 21, top: 16, width: 17, height: 9, borderRadius: 8, opacity: 0.9 },
  crownFruitOne: { position: 'absolute', left: 14, top: 45, width: 7, height: 8, borderRadius: 5, borderWidth: 1, borderColor: 'rgba(255,255,255,0.75)' },
  crownFruitTwo: { position: 'absolute', right: 13, top: 44, width: 7, height: 8, borderRadius: 5, borderWidth: 1, borderColor: 'rgba(255,255,255,0.75)' },
  crownFruitThree: { position: 'absolute', left: 38, top: 56, width: 6, height: 7, borderRadius: 5, borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)' },
  crownGlint: { position: 'absolute', top: 5, right: 15, width: 12, height: 12, borderRadius: 8, backgroundColor: 'rgba(255,244,181,0.85)', alignItems: 'center', justifyContent: 'center' },
  glintText: { color: '#FFFDF0', fontSize: 7 },
  flowerPatch: { position: 'absolute', width: 49, height: 20, zIndex: 0 },
  butterfly: { position: 'absolute', zIndex: 2, fontSize: 20, textShadowColor: 'rgba(255,242,198,0.7)', textShadowRadius: 6 },
  flowerStem: { position: 'absolute', bottom: 1, width: 3, borderRadius: 2, backgroundColor: '#438D56' },
  flowerHead: { position: 'absolute', left: -4, width: 11, height: 11, borderRadius: 8, borderWidth: 2, borderColor: '#FFF0D2' },
  flowerLeaf: { position: 'absolute', left: -4, top: 5, width: 7, height: 4, borderRadius: 5, backgroundColor: '#76B968', transform: [{ rotate: '-22deg' }] },
  mushroom: { position: 'absolute', left: '54%', bottom: '8%', alignItems: 'center' },
  mushroomCap: { fontSize: 19 },
  mushroomGlow: { position: 'absolute', bottom: -2, width: 28, height: 7, borderRadius: 15, backgroundColor: 'rgba(227,116,217,0.2)' },
  sparkle: { position: 'absolute', fontSize: 13, zIndex: 1, textShadowColor: 'rgba(255,243,167,0.6)', textShadowRadius: 7 },
  rainSheet: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden', opacity: 0.65 },
  raindrop: { position: 'absolute', color: '#D8F4FF', fontSize: 17 },
  snow: { position: 'absolute', top: '19%', left: '8%', right: '8%', alignItems: 'center', opacity: 0.65 },
  lanternGlow: { position: 'absolute', left: '7%', bottom: '12%', width: 90, height: 75, borderRadius: 45, backgroundColor: 'rgba(255,201,101,0.11)' },
});
