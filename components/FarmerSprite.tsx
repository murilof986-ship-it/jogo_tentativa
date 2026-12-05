import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

export type FarmerActivity =
  | 'idle'
  | 'walking'
  | 'planting'
  | 'watering'
  | 'harvesting'
  | 'feeding'
  | 'carrying'
  | 'celebrating';

type FarmerSpriteProps = {
  position: Animated.ValueXY;
  direction: string;
  activity: FarmerActivity;
};

const actionEmojis: Partial<Record<FarmerActivity, string>> = {
  planting: '🌱',
  watering: '💧',
  harvesting: '✨',
  feeding: '🥬',
  carrying: '🧺',
  celebrating: '⭐',
};

export function FarmerSprite({ position, direction, activity }: FarmerSpriteProps) {
  const [step] = useState(() => new Animated.Value(0));
  const moving = activity === 'walking';
  const working = ['planting', 'watering', 'harvesting', 'feeding', 'carrying'].includes(activity);
  const facingBack = direction.includes('↑');

  useEffect(() => {
    if (!moving && activity !== 'celebrating' && !working) {
      step.stopAnimation();
      step.setValue(0);
      return;
    }
    const sequence = Animated.sequence([
        Animated.timing(step, { toValue: 1, duration: moving ? 190 : 320, useNativeDriver: true }),
        Animated.timing(step, { toValue: 0, duration: moving ? 190 : 320, useNativeDriver: true }),
      ]);
    const animation = moving || activity === 'celebrating' ? Animated.loop(sequence) : sequence;
    animation.start();
    return () => animation.stop();
  }, [activity, moving, step, working]);

  const legLeft = step.interpolate({ inputRange: [0, 1], outputRange: moving ? [-5, 5] : [0, 0] });
  const legRight = step.interpolate({ inputRange: [0, 1], outputRange: moving ? [5, -5] : [0, 0] });
  const armLeft = step.interpolate({ inputRange: [0, 1], outputRange: moving ? [12, -12] : working ? [8, -34] : [0, 0] });
  const armRight = step.interpolate({ inputRange: [0, 1], outputRange: moving ? [-12, 12] : working ? [-34, 8] : [0, 0] });
  const bodyLift = step.interpolate({ inputRange: [0, 1], outputRange: activity === 'celebrating' ? [0, -5] : moving ? [0, -2] : [0, 0] });

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.position, { transform: [{ translateX: position.x }, { translateY: position.y }] }]}
    >
      <View style={styles.shadow} />
      <Animated.View style={[styles.bodyGroup, { transform: [{ translateY: bodyLift }] }]}>
        <Animated.View style={[styles.arm, styles.armLeft, { transform: [{ rotate: armLeft.interpolate({ inputRange: [-12, 12], outputRange: ['-12deg', '12deg'] }) }] }]} />
        <Animated.View style={[styles.arm, styles.armRight, { transform: [{ rotate: armRight.interpolate({ inputRange: [-12, 12], outputRange: ['-12deg', '12deg'] }) }] }]} />
        <View style={styles.overalls}>
          <View style={styles.bib} />
          <View style={styles.stitch} />
        </View>
        <Animated.View style={[styles.leg, styles.legLeft, { transform: [{ rotate: legLeft.interpolate({ inputRange: [-5, 5], outputRange: ['-9deg', '9deg'] }) }] }]}>
          <View style={styles.boot} />
        </Animated.View>
        <Animated.View style={[styles.leg, styles.legRight, { transform: [{ rotate: legRight.interpolate({ inputRange: [-5, 5], outputRange: ['-9deg', '9deg'] }) }] }]}>
          <View style={styles.boot} />
        </Animated.View>
        <View style={[styles.head, facingBack && styles.headBack]}>
          <View style={styles.earLeft} />
          <View style={styles.earRight} />
          {!facingBack ? <><View style={styles.eyeLeft} /><View style={styles.eyeRight} /><View style={styles.nose} /></> : null}
          <View style={styles.hair} />
        </View>
        <View style={styles.hatBrim} />
        <View style={styles.hat} />
        {activity === 'carrying' ? <Text style={styles.heldItem}>📦</Text> : null}
      </Animated.View>
      {moving ? <View style={styles.directionBubble}><Text style={styles.direction}>{direction}</Text></View> : null}
      {actionEmojis[activity] ? <View style={styles.actionBubble}><Text style={styles.actionEmoji}>{actionEmojis[activity]}</Text></View> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  position: { position: 'absolute', left: -22, top: -57, width: 44, height: 62, alignItems: 'center', justifyContent: 'flex-end', zIndex: 5, elevation: 8 },
  shadow: { position: 'absolute', bottom: 1, width: 34, height: 8, borderRadius: 8, backgroundColor: 'rgba(49,65,42,0.35)' },
  bodyGroup: { width: 38, height: 59, alignItems: 'center', justifyContent: 'flex-start' },
  head: { position: 'absolute', top: 10, width: 21, height: 21, borderRadius: 11, backgroundColor: '#E9B88B', borderWidth: 1, borderColor: '#A66D4E', zIndex: 3 },
  headBack: { backgroundColor: '#B7774D' },
  hair: { position: 'absolute', top: -1, left: 2, width: 15, height: 7, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: '#70472F' },
  earLeft: { position: 'absolute', left: -3, top: 8, width: 5, height: 7, borderRadius: 4, backgroundColor: '#D99C70' },
  earRight: { position: 'absolute', right: -3, top: 8, width: 5, height: 7, borderRadius: 4, backgroundColor: '#D99C70' },
  eyeLeft: { position: 'absolute', left: 5, top: 8, width: 2, height: 3, borderRadius: 2, backgroundColor: '#3E352D' },
  eyeRight: { position: 'absolute', right: 5, top: 8, width: 2, height: 3, borderRadius: 2, backgroundColor: '#3E352D' },
  nose: { position: 'absolute', left: 8, top: 13, width: 5, height: 3, borderRadius: 3, backgroundColor: '#B96F64' },
  hatBrim: { position: 'absolute', top: 9, width: 31, height: 5, borderRadius: 4, backgroundColor: '#9D6B3D', borderWidth: 1, borderColor: '#704A2D', zIndex: 4 },
  hat: { position: 'absolute', top: 3, width: 20, height: 9, borderTopLeftRadius: 9, borderTopRightRadius: 9, backgroundColor: '#C69550', borderWidth: 1, borderColor: '#8A6139', zIndex: 4 },
  heldItem: { position: 'absolute', right: -3, top: 37, fontSize: 12, zIndex: 5 },
  overalls: { position: 'absolute', top: 29, width: 20, height: 17, borderRadius: 6, backgroundColor: '#4E8190', borderWidth: 1, borderColor: '#355E6C', zIndex: 2 },
  bib: { position: 'absolute', top: -3, left: 3, width: 12, height: 9, borderRadius: 3, backgroundColor: '#699FA8', borderWidth: 1, borderColor: '#355E6C' },
  stitch: { position: 'absolute', top: 1, left: 6, width: 2, height: 2, borderRadius: 2, backgroundColor: '#E9D9A3' },
  arm: { position: 'absolute', top: 30, width: 7, height: 20, borderRadius: 5, backgroundColor: '#E0AD80', borderWidth: 1, borderColor: '#A66D4E', zIndex: 1 },
  armLeft: { left: 4 },
  armRight: { right: 4 },
  leg: { position: 'absolute', top: 44, width: 8, height: 12, borderRadius: 3, backgroundColor: '#456D7A', zIndex: 2 },
  legLeft: { left: 11 },
  legRight: { right: 11 },
  boot: { position: 'absolute', bottom: 0, left: -2, width: 12, height: 5, borderRadius: 3, backgroundColor: '#60452F' },
  directionBubble: { position: 'absolute', top: 10, right: -1, width: 16, height: 16, borderRadius: 8, backgroundColor: '#FFF8D9', borderWidth: 1, borderColor: '#DEA84F', alignItems: 'center', justifyContent: 'center' },
  actionBubble: { position: 'absolute', top: 3, right: -4, minWidth: 20, height: 20, borderRadius: 10, backgroundColor: '#FFF8D9', borderWidth: 1, borderColor: '#DEA84F', alignItems: 'center', justifyContent: 'center' },
  actionEmoji: { fontSize: 12 },
  direction: { color: '#76572D', fontSize: 9, fontWeight: '900' },
});
