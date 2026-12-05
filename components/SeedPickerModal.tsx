import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { CropId } from '@/types/farm';
import { CROPS } from '@/utils/farmCatalog';

type SeedPickerModalProps = {
  seeds: Record<CropId, number>;
  onSelect: (cropId: CropId) => void;
  onClose: () => void;
};

const cropIds: CropId[] = ['corn', 'tomato', 'carrot', 'strawberry'];

export function SeedPickerModal({ seeds, onSelect, onClose }: SeedPickerModalProps) {
  return (
    <View accessibilityViewIsModal style={styles.overlay}>
      <View style={styles.card}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
        <Text style={styles.title}>Escolha uma semente 🌱</Text>
        <Text style={styles.subtitle}>Cada plantinha tem sua continha especial!</Text>
        <View style={styles.crops}>
          {cropIds.map((cropId) => {
            const crop = CROPS[cropId];
            return (
              <Pressable
                accessibilityRole="button"
                key={cropId}
                onPress={() => onSelect(cropId)}
                style={styles.cropCard}
              >
                <Text style={styles.cropEmoji}>{crop.emoji}</Text>
                <Text style={styles.cropName}>{crop.name}</Text>
                <Text style={styles.cropCount}>🌱 {seeds[cropId]} · {crop.sellPrice} 🪙</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 20, elevation: 20, backgroundColor: 'rgba(25,42,30,0.58)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  card: { width: '100%', maxWidth: 560, backgroundColor: '#FFFEF8', borderRadius: 22, padding: 18, alignItems: 'center' },
  close: { position: 'absolute', top: 10, right: 11, width: 30, height: 30, borderRadius: 15, backgroundColor: '#F0F3EA', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 14, fontWeight: '800' },
  title: { color: '#344B37', fontSize: 19, fontWeight: '900' },
  subtitle: { color: '#7C8779', fontSize: 11, marginTop: 4, marginBottom: 13 },
  crops: { flexDirection: 'row', gap: 8, width: '100%' },
  cropCard: { flex: 1, minHeight: 92, borderRadius: 15, backgroundColor: '#F0F6E8', alignItems: 'center', justifyContent: 'center', padding: 7 },
  cropEmoji: { fontSize: 27 },
  cropName: { color: '#3F5740', fontSize: 11, fontWeight: '900', marginTop: 3 },
  cropCount: { color: '#778572', fontSize: 8, marginTop: 3 },
});
