import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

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
      <LinearGradient colors={['#FFFEF1', '#F0F7E5', '#EAF3DF']} style={styles.card}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
        <Text pointerEvents="none" style={styles.sparkles}>✧　✦　✧</Text>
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
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
<<<<<<< Updated upstream
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 20, elevation: 20, backgroundColor: 'rgba(25,42,30,0.58)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  card: { width: '100%', maxWidth: 560, backgroundColor: '#F3E4BD', borderColor: '#77543A', borderWidth: 4, padding: 16, alignItems: 'center' },
  close: { position: 'absolute', top: 3, right: 5, width: 30, height: 30, backgroundColor: '#E8D4A8', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 14, fontWeight: '800' },
  title: { color: '#344B37', fontSize: 17, fontWeight: '900' },
  subtitle: { color: '#6F6958', fontSize: 11, marginTop: 4, marginBottom: 13 },
  crops: { flexDirection: 'row', gap: 8, width: '100%' },
  cropCard: { flex: 1, minHeight: 92, borderWidth: 2, borderColor: '#A6966C', backgroundColor: '#E4EBCB', alignItems: 'center', justifyContent: 'center', padding: 7 },
=======
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 20, elevation: 20, backgroundColor: 'rgba(36,61,57,0.46)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  card: { width: '100%', maxWidth: 560, borderRadius: 27, borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)', padding: 18, alignItems: 'center', overflow: 'hidden', shadowColor: '#345A4D', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 12 },
  close: { position: 'absolute', top: 10, right: 11, width: 31, height: 31, borderRadius: 16, backgroundColor: 'rgba(219,232,207,0.9)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 14, fontWeight: '800' },
  sparkles: { position: 'absolute', left: 15, top: 8, color: '#D5B75D', fontSize: 13 },
  title: { color: '#344B37', fontSize: 19, fontWeight: '900' },
  subtitle: { color: '#71806C', fontSize: 11, marginTop: 4, marginBottom: 13 },
  crops: { flexDirection: 'row', gap: 8, width: '100%' },
  cropCard: { flex: 1, minHeight: 92, borderRadius: 19, borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)', backgroundColor: 'rgba(217,239,203,0.82)', alignItems: 'center', justifyContent: 'center', padding: 7, shadowColor: '#84AD70', shadowOpacity: 0.16, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  cropEmoji: { fontSize: 27 },
>>>>>>> Stashed changes
  cropName: { color: '#3F5740', fontSize: 11, fontWeight: '900', marginTop: 3 },
  cropCount: { color: '#778572', fontSize: 8, marginTop: 3 },
});
