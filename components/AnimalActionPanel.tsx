import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PixelSprite } from '@/components/PixelSprite';
import type { AnimalId, AnimalState } from '@/types/farm';
import { ANIMALS } from '@/utils/farmCatalog';

type AnimalActionPanelProps = {
  animalId: AnimalId;
  animal: AnimalState;
  products: number;
  onFeed: () => void;
  onCollect: () => void;
  onClose: () => void;
};

export function AnimalActionPanel({
  animalId,
  animal,
  products,
  onFeed,
  onCollect,
  onClose,
}: AnimalActionPanelProps) {
  const details = ANIMALS[animalId];

  return (
    <View accessibilityViewIsModal style={styles.overlay}>
      <View style={styles.card}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>×</Text>
        </Pressable>
        <PixelSprite sprite={animalId} size={48} />
        <Text style={styles.title}>{details.name} · {details.building}</Text>
        <Text style={styles.subtitle}>Fome {animal.hunger}%　Alegria {animal.happiness}%　Energia {animal.energy}%</Text>
        <Text style={styles.stock}>✨ Guardado: {products} · {details.product}</Text>
        <View style={styles.actions}>
          <Pressable accessibilityRole="button" onPress={onFeed} style={[styles.action, styles.feed]}>
            <Text style={styles.actionText}>🥬 Alimentar</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onCollect} style={[styles.action, styles.collect]}>
            <Text style={styles.actionText}>✨ Coletar</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 30, elevation: 30, backgroundColor: 'rgba(24,37,29,0.42)', alignItems: 'center', justifyContent: 'center', padding: 18 },
  card: { width: '100%', maxWidth: 340, alignItems: 'center', backgroundColor: '#F3E4BD', borderColor: '#77543A', borderWidth: 4, padding: 15 },
  close: { position: 'absolute', right: 5, top: 3, zIndex: 1, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#674D37', fontSize: 24, fontWeight: '900' },
  title: { color: '#3F5037', fontSize: 14, fontWeight: '900', marginTop: 5, textAlign: 'center' },
  subtitle: { color: '#73654D', fontSize: 9, textAlign: 'center', marginTop: 6 },
  stock: { color: '#81663B', fontSize: 9, fontWeight: '800', marginTop: 5 },
  actions: { flexDirection: 'row', gap: 8, width: '100%', marginTop: 13 },
  action: { flex: 1, minHeight: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#8E7049' },
  feed: { backgroundColor: '#A8C77B' },
  collect: { backgroundColor: '#E2B85D' },
  actionText: { color: '#3E4B31', fontSize: 10, fontWeight: '900' },
});
