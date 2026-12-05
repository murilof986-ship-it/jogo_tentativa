import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import type { AnimalId, AnimalState } from '@/types/farm';
import { ANIMALS } from '@/utils/farmCatalog';

type AnimalPenProps = {
  animalId: AnimalId;
  animal: AnimalState;
  products: number;
  onFeed: (pageX: number, pageY: number) => void;
  onCollect: (pageX: number, pageY: number) => void;
};

function NeedBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={styles.needRow}>
      <Text style={styles.needLabel}>{label}</Text>
      <View style={styles.needTrack}>
        <View style={[styles.needFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const avatarColors: Record<AnimalId, string> = {
  horse: '#FFE6C9',
  chicken: '#FFF0AE',
  pig: '#FFDDE4',
  cow: '#DDF3FA',
};

export function AnimalPen({ animalId, animal, products, onFeed, onCollect }: AnimalPenProps) {
  const [walk] = useState(() => new Animated.Value(0));
  const [breath] = useState(() => new Animated.Value(0));
  const details = ANIMALS[animalId];

  useEffect(() => {
    const walking = Animated.loop(
      Animated.sequence([
        Animated.timing(walk, { toValue: 1, duration: 850, useNativeDriver: true }),
        Animated.timing(walk, { toValue: 0, duration: 850, useNativeDriver: true }),
      ]),
    );
    const breathing = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, { toValue: 1, duration: 1050, useNativeDriver: true }),
        Animated.timing(breath, { toValue: 0, duration: 1050, useNativeDriver: true }),
      ]),
    );
    walking.start();
    breathing.start();
    return () => {
      walking.stop();
      breathing.stop();
    };
  }, [breath, walk]);

  const translateX = walk.interpolate({ inputRange: [0, 1], outputRange: [-5, 6] });
  const scaleY = breath.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1.04] });
  const feedFromTouch = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onFeed(event.nativeEvent.pageX, event.nativeEvent.pageY);
  };
  const collectFromTouch = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onCollect(event.nativeEvent.pageX, event.nativeEvent.pageY);
  };

  return (
    <LinearGradient colors={['rgba(255,255,247,0.96)', 'rgba(230,250,220,0.92)']} style={styles.pen}>
      <View style={styles.penHeading}>
        <Text style={styles.penName}>{details.emoji} {details.name} · {details.building}</Text>
        <Text style={styles.productCount}>✨ {products}</Text>
      </View>
      <View style={styles.animalRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Cuidar de ${details.name}`}
          onPress={feedFromTouch}
          style={styles.animalSpot}
        >
          <View style={[styles.avatarHalo, { backgroundColor: avatarColors[animalId] }]}>
            <View style={styles.avatarShine} />
            <Animated.Text style={[styles.animal, { transform: [{ translateX }, { scaleY }] }]}>
              {details.emoji}
            </Animated.Text>
            {animal.happiness >= 80 ? <Text style={styles.happySparkle}>♥</Text> : null}
          </View>
          {animal.hunger >= 70 ? <Text style={styles.hungryBubble}>🥕</Text> : null}
        </Pressable>
        <View style={styles.needs}>
          <NeedBar label="Fome" value={100 - animal.hunger} color={animal.hunger >= 70 ? '#E79C4C' : '#79B957'} />
          <NeedBar label="Alegria" value={animal.happiness} color="#E8A7B1" />
          <NeedBar label="Energia" value={animal.energy} color="#78A8D7" />
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={feedFromTouch} style={[styles.action, styles.feedAction]}>
          <Text style={styles.actionText}>🥬 Cuidar</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={collectFromTouch} style={[styles.action, styles.collectAction]}>
          <Text style={styles.actionText}>✨ Pegar</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  pen: { width: '48.5%', height: '48%', minHeight: 78, borderRadius: 17, borderWidth: 1, borderColor: 'rgba(255,255,255,0.78)', paddingHorizontal: 7, paddingVertical: 5, justifyContent: 'space-between', overflow: 'hidden', shadowColor: '#577A51', shadowOpacity: 0.18, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  penHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  penName: { color: '#4C6347', fontWeight: '900', fontSize: 10 },
  productCount: { color: '#AF873A', fontSize: 9, fontWeight: '900' },
  animalRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 },
  animalSpot: { width: '36%', alignItems: 'center', justifyContent: 'center' },
  avatarHalo: { width: 47, height: 43, borderRadius: 24, borderWidth: 2, borderColor: 'rgba(255,255,255,0.96)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', shadowColor: '#638D62', shadowOpacity: 0.18, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  avatarShine: { position: 'absolute', top: 3, left: 7, width: 18, height: 7, borderRadius: 7, backgroundColor: 'rgba(255,255,255,0.7)' },
  animal: { fontSize: 27, textShadowColor: 'rgba(89,102,72,0.2)', textShadowRadius: 4 },
  happySparkle: { position: 'absolute', right: 4, top: 1, color: '#F27480', fontSize: 10, textShadowColor: '#FFF4B0', textShadowRadius: 4 },
  hungryBubble: { position: 'absolute', top: -4, right: -1, fontSize: 11, backgroundColor: '#FFF7DD', borderRadius: 9, overflow: 'hidden' },
  needs: { flex: 1, gap: 3 },
  needRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  needLabel: { width: 31, color: '#778A71', fontSize: 6, fontWeight: '800' },
  needTrack: { flex: 1, height: 5, backgroundColor: 'rgba(110,142,98,0.16)', borderRadius: 4, overflow: 'hidden' },
  needFill: { height: '100%', borderRadius: 4 },
  actions: { flexDirection: 'row', gap: 4 },
  action: { flex: 1, minHeight: 25, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center', shadowColor: '#638D62', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  feedAction: { backgroundColor: '#B7E89B' },
  collectAction: { backgroundColor: '#FFE08C' },
  actionText: { color: '#456148', fontSize: 8, fontWeight: '900' },
});
