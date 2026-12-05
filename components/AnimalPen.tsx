import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import type { AnimalId, AnimalState } from '@/types/farm';
import { ANIMALS } from '@/utils/farmCatalog';

type AnimalPenProps = {
  animalId: AnimalId;
  animal: AnimalState;
  products: number;
  onFeed: () => void;
  onCollect: () => void;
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

export function AnimalPen({ animalId, animal, products, onFeed, onCollect }: AnimalPenProps) {
  const [walk] = useState(() => new Animated.Value(0));
  const details = ANIMALS[animalId];

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(walk, { toValue: 1, duration: 850, useNativeDriver: true }),
        Animated.timing(walk, { toValue: 0, duration: 850, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [walk]);

  const translateX = walk.interpolate({ inputRange: [0, 1], outputRange: [-5, 6] });

  return (
    <View style={styles.pen}>
      <View style={styles.penHeading}>
        <Text style={styles.penName}>{details.emoji} {details.name} · {details.building}</Text>
        <Text style={styles.productCount}>✨ {products}</Text>
      </View>
      <View style={styles.animalRow}>
        <View style={styles.animalSpot}>
          <Animated.Text style={[styles.animal, { transform: [{ translateX }] }]}>
            {details.emoji}
          </Animated.Text>
          {animal.hunger >= 70 ? <Text style={styles.hungryBubble}>🥕</Text> : null}
        </View>
        <View style={styles.needs}>
          <NeedBar label="Fome" value={100 - animal.hunger} color={animal.hunger >= 70 ? '#E79C4C' : '#79B957'} />
          <NeedBar label="Alegria" value={animal.happiness} color="#E8A7B1" />
          <NeedBar label="Energia" value={animal.energy} color="#78A8D7" />
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={onFeed} style={[styles.action, styles.feedAction]}>
          <Text style={styles.actionText}>🥬 Cuidar</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onCollect} style={[styles.action, styles.collectAction]}>
          <Text style={styles.actionText}>✨ Pegar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pen: { width: '48.5%', height: '48%', minHeight: 78, backgroundColor: '#FFF5DC', borderRadius: 13, borderWidth: 2, borderColor: '#CFAD76', paddingHorizontal: 7, paddingVertical: 5, justifyContent: 'space-between' },
  penHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  penName: { color: '#574932', fontWeight: '900', fontSize: 10 },
  productCount: { color: '#8B753D', fontSize: 9, fontWeight: '800' },
  animalRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 },
  animalSpot: { width: '36%', alignItems: 'center', justifyContent: 'center' },
  animal: { fontSize: 26 },
  hungryBubble: { position: 'absolute', top: -4, right: -1, fontSize: 11 },
  needs: { flex: 1, gap: 3 },
  needRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  needLabel: { width: 31, color: '#897D68', fontSize: 6, fontWeight: '800' },
  needTrack: { flex: 1, height: 4, backgroundColor: '#E8E2D3', borderRadius: 4, overflow: 'hidden' },
  needFill: { height: '100%', borderRadius: 4 },
  actions: { flexDirection: 'row', gap: 4 },
  action: { flex: 1, minHeight: 23, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  feedAction: { backgroundColor: '#E5F0DC' },
  collectAction: { backgroundColor: '#FFF0C9' },
  actionText: { color: '#5C5941', fontSize: 8, fontWeight: '900' },
});
