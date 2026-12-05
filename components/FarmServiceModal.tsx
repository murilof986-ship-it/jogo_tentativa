import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { AnimalId, CropId, FarmState } from '@/types/farm';
import { ANIMALS, CROPS } from '@/utils/farmCatalog';

type FarmServiceModalProps = {
  mode: 'market' | 'inventory';
  farm: FarmState;
  onBuySeeds: (cropId: CropId) => void;
  onSell: () => void;
  onClose: () => void;
};

export function FarmServiceModal({ mode, farm, onBuySeeds, onSell, onClose }: FarmServiceModalProps) {
  const market = mode === 'market';
  return (
    <View style={styles.scrim}>
      <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={StyleSheet.absoluteFill} />
      <View style={styles.card}>
        <Text style={styles.eyebrow}>{market ? 'MERCADO DA VILA' : 'CELEIRO DA FAZENDA'}</Text>
        <Text style={styles.title}>{market ? 'Loja de sementes' : 'Seu inventário'}</Text>
        <Text style={styles.coins}>🪙 {farm.coins} moedas</Text>
        {market ? (
          <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
            {(Object.keys(CROPS) as CropId[]).map((id) => (
              <Pressable key={id} accessibilityRole="button" onPress={() => onBuySeeds(id)} style={styles.row}>
                <Text style={styles.itemEmoji}>{CROPS[id].emoji}</Text>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{CROPS[id].name}</Text>
                  <Text style={styles.itemCount}>{farm.seeds[id]} sementes na bolsa</Text>
                </View>
                <Text style={styles.buy}>5 · 10 🪙</Text>
              </Pressable>
            ))}
          </ScrollView>
        ) : (
          <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
            {(Object.keys(CROPS) as CropId[]).map((id) => (
              <View key={id} style={styles.row}>
                <Text style={styles.itemEmoji}>{CROPS[id].emoji}</Text>
                <Text style={styles.itemName}>{CROPS[id].name}</Text>
                <Text style={styles.itemCount}>× {farm.inventory[id]}</Text>
              </View>
            ))}
            {(Object.keys(ANIMALS) as AnimalId[]).map((id) => (
              <View key={id} style={styles.row}>
                <Text style={styles.itemEmoji}>{ANIMALS[id].emoji}</Text>
                <Text style={styles.itemName}>{ANIMALS[id].product}</Text>
                <Text style={styles.itemCount}>× {farm.products[id]}</Text>
              </View>
            ))}
            <Pressable accessibilityRole="button" onPress={onSell} style={[styles.row, styles.sellRow]}>
              <Text style={styles.sellText}>📦 Vender produtos com matemática</Text>
            </Pressable>
          </ScrollView>
        )}
        <Pressable accessibilityRole="button" onPress={onClose} style={styles.close}><Text style={styles.closeText}>Fechar</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill, zIndex: 21, alignItems: 'center', justifyContent: 'center', padding: 22, backgroundColor: 'rgba(36,54,39,0.38)' },
  card: { width: '100%', maxWidth: 390, maxHeight: '82%', padding: 19, borderRadius: 25, backgroundColor: '#FFF9E9', borderWidth: 2, borderColor: '#EAD49C', shadowColor: '#344D37', shadowOpacity: 0.24, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 12 },
  eyebrow: { color: '#A27E41', fontSize: 9, fontWeight: '900', letterSpacing: 1.1, textAlign: 'center' },
  title: { marginTop: 7, color: '#3F6248', fontSize: 20, fontWeight: '900', textAlign: 'center' },
  coins: { marginTop: 5, color: '#9D783D', fontSize: 12, fontWeight: '800', textAlign: 'center' },
  list: { maxHeight: 380, marginTop: 14 },
  listContent: { gap: 7 },
  row: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, backgroundColor: '#F4F0D9', borderWidth: 1, borderColor: '#E9E3C9' },
  itemEmoji: { width: 30, textAlign: 'center', fontSize: 21 },
  itemInfo: { flex: 1 }, itemName: { flex: 1, color: '#4D6548', fontSize: 12, fontWeight: '900' },
  itemCount: { color: '#869078', fontSize: 10, fontWeight: '800' },
  buy: { color: '#A97931', fontSize: 10, fontWeight: '900' },
  sellRow: { justifyContent: 'center', marginTop: 5, backgroundColor: '#F5DC99' },
  sellText: { color: '#73562C', fontSize: 11, fontWeight: '900' },
  close: { alignSelf: 'center', paddingHorizontal: 18, paddingVertical: 10, marginTop: 8 },
  closeText: { color: '#7C8975', fontSize: 11, fontWeight: '800' },
});
