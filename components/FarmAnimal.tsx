import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';

import type { AnimalId, AnimalState } from '@/types/farm';
import { ANIMALS } from '@/utils/farmCatalog';

type FarmAnimalProps = {
  animalId: AnimalId;
  animal: AnimalState;
  products: number;
  onPress: (pageX: number, pageY: number) => void;
  style?: StyleProp<ViewStyle>;
};

const palettes: Record<AnimalId, { body: string; head: string; detail: string }> = {
  cow: { body: '#F5F0E5', head: '#F5F0E5', detail: '#536A61' },
  horse: { body: '#9B6043', head: '#A76D4C', detail: '#593C30' },
  pig: { body: '#F0A9A2', head: '#F5B7AE', detail: '#B96F6A' },
  chicken: { body: '#F3D27C', head: '#F7D98D', detail: '#C66E4D' },
};

export function FarmAnimal({ animalId, animal, products, onPress, style }: FarmAnimalProps) {
  const [step] = useState(() => new Animated.Value(0));
  const details = ANIMALS[animalId];
  const colors = palettes[animalId];

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(step, { toValue: 1, duration: 740, useNativeDriver: true }),
        Animated.timing(step, { toValue: 0, duration: 740, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [step]);

  const legA = step.interpolate({ inputRange: [0, 1], outputRange: ['-7deg', '7deg'] });
  const legB = step.interpolate({ inputRange: [0, 1], outputRange: ['7deg', '-7deg'] });
  const bob = step.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });
  const headBob = step.interpolate({ inputRange: [0, 1], outputRange: animalId === 'chicken' ? [0, 3] : [0, -1] });
  const press = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onPress(event.nativeEvent.pageX, event.nativeEvent.pageY);
  };

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Conversar com ${details.name}`} onPress={press} style={[styles.container, style]}>
      <Animated.View style={[styles.creature, { transform: [{ translateY: bob }] }]}>
        <View style={styles.shadow} />
        <Animated.View style={[styles.leg, styles.legOne, { transform: [{ rotate: legA }] }]} />
        <Animated.View style={[styles.leg, styles.legTwo, { transform: [{ rotate: legB }] }]} />
        <Animated.View style={[styles.leg, styles.legThree, { transform: [{ rotate: legB }] }]} />
        <Animated.View style={[styles.leg, styles.legFour, { transform: [{ rotate: legA }] }]} />
        <View style={[styles.body, { backgroundColor: colors.body }]}>
          {animalId === 'cow' ? <><View style={[styles.cowPatch, styles.cowPatchOne]} /><View style={[styles.cowPatch, styles.cowPatchTwo]} /></> : null}
          {animalId === 'horse' ? <View style={styles.saddle} /> : null}
          {animalId === 'pig' ? <View style={styles.tail} /> : null}
          {animalId === 'chicken' ? <View style={styles.wing} /> : null}
        </View>
        <Animated.View style={[styles.head, animalId === 'chicken' && styles.chickenHead, { backgroundColor: colors.head, transform: [{ translateY: headBob }] }]}>
          {animalId === 'cow' ? <><View style={styles.hornLeft} /><View style={styles.hornRight} /></> : null}
          {animalId === 'horse' ? <View style={styles.mane} /> : null}
          {animalId === 'chicken' ? <View style={styles.comb} /> : null}
          <View style={styles.eye} />
          <View style={[styles.snout, { backgroundColor: colors.detail }]} />
          {animalId === 'chicken' ? <View style={styles.beak} /> : null}
        </Animated.View>
        {animal.hunger > 72 ? <Text style={styles.need}>🥕</Text> : null}
        {animal.happiness > 80 ? <Text style={styles.heart}>♥</Text> : null}
      </Animated.View>
      <View style={styles.namePill}><Text style={styles.name}>{details.name}</Text>{products > 0 ? <Text style={styles.product}> ✨{products}</Text> : null}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', width: 72, height: 78, alignItems: 'center', justifyContent: 'flex-end', zIndex: 3 },
  creature: { width: 58, height: 54, alignItems: 'center', justifyContent: 'flex-end' },
  shadow: { position: 'absolute', bottom: 2, width: 52, height: 9, borderRadius: 20, backgroundColor: 'rgba(57,75,43,0.2)' },
  body: { position: 'absolute', bottom: 12, left: 8, width: 40, height: 27, borderRadius: 18, borderWidth: 2, borderColor: 'rgba(82,77,56,0.28)', overflow: 'hidden', zIndex: 2 },
  head: { position: 'absolute', right: 0, bottom: 21, width: 24, height: 26, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(82,77,56,0.3)', zIndex: 4 },
  chickenHead: { width: 21, height: 21, right: 4, bottom: 25 },
  eye: { position: 'absolute', top: 7, right: 6, width: 3, height: 4, borderRadius: 2, backgroundColor: '#332D29' },
  snout: { position: 'absolute', bottom: 3, right: 0, width: 9, height: 7, borderRadius: 5, opacity: 0.88 },
  beak: { position: 'absolute', right: -5, top: 10, width: 7, height: 5, backgroundColor: '#E89B42', borderRadius: 3 },
  leg: { position: 'absolute', bottom: 5, width: 5, height: 15, borderRadius: 4, backgroundColor: '#79583E' },
  legOne: { left: 14, zIndex: 1 }, legTwo: { left: 23, zIndex: 3 }, legThree: { right: 18, zIndex: 1 }, legFour: { right: 9, zIndex: 3 },
  cowPatch: { position: 'absolute', width: 11, height: 13, borderRadius: 8, backgroundColor: '#515F58' },
  cowPatchOne: { left: 5, top: 3 }, cowPatchTwo: { right: 3, bottom: 2, width: 9, height: 11 },
  saddle: { position: 'absolute', left: 13, top: 2, width: 16, height: 14, borderRadius: 5, backgroundColor: '#CA9960', borderWidth: 1, borderColor: '#74523B' },
  tail: { position: 'absolute', right: -7, top: 10, width: 13, height: 4, borderRadius: 4, backgroundColor: '#D78983', transform: [{ rotate: '-35deg' }] },
  wing: { position: 'absolute', left: 7, top: 6, width: 18, height: 12, borderRadius: 12, backgroundColor: '#E7BE66', borderWidth: 1, borderColor: '#D5AA57' },
  mane: { position: 'absolute', left: -2, top: 2, width: 7, height: 20, borderRadius: 5, backgroundColor: '#51372D' },
  hornLeft: { position: 'absolute', left: 1, top: -7, width: 5, height: 9, borderRadius: 4, backgroundColor: '#E7D7AA', transform: [{ rotate: '-20deg' }] },
  hornRight: { position: 'absolute', right: 1, top: -7, width: 5, height: 9, borderRadius: 4, backgroundColor: '#E7D7AA', transform: [{ rotate: '20deg' }] },
  comb: { position: 'absolute', top: -7, left: 7, width: 8, height: 9, borderRadius: 5, backgroundColor: '#D76554' },
  need: { position: 'absolute', top: -7, right: -4, fontSize: 12 }, heart: { position: 'absolute', top: -8, left: 1, color: '#E97883', fontSize: 13 },
  namePill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, backgroundColor: 'rgba(255,249,221,0.9)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.85)', marginBottom: 1 },
  name: { color: '#516449', fontSize: 7, fontWeight: '900' }, product: { color: '#A47A33', fontSize: 7, fontWeight: '900' },
});
