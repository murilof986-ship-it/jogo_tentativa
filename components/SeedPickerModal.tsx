import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PixelSprite } from '@/components/PixelSprite';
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
                <PixelSprite sprite={cropId} size={30} />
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
  card: { width: '100%', maxWidth: 560, backgroundColor: '#F3E4BD', borderColor: '#77543A', borderWidth: 4, padding: 16, alignItems: 'center' },
  close: { position: 'absolute', top: 3, right: 5, width: 30, height: 30, backgroundColor: '#E8D4A8', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 14, fontWeight: '800' },
  title: { color: '#344B37', fontSize: 17, fontWeight: '900' },
  subtitle: { color: '#6F6958', fontSize: 11, marginTop: 4, marginBottom: 13 },
  crops: { flexDirection: 'row', gap: 8, width: '100%' },
  cropCard: { flex: 1, minHeight: 92, borderWidth: 2, borderColor: '#A6966C', backgroundColor: '#E4EBCB', alignItems: 'center', justifyContent: 'center', padding: 7 },
  cropName: { color: '#3F5740', fontSize: 11, fontWeight: '900', marginTop: 3 },
  cropCount: { color: '#778572', fontSize: 8, marginTop: 3 },
});
