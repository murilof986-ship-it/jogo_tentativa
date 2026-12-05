import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PixelSprite } from '@/components/PixelSprite';
import { AppButton } from '@/components/AppButton';

type VillageOrderPanelProps = {
  progress: number;
  claimed: boolean;
  onClaim: () => void;
  onClose: () => void;
};

export function VillageOrderPanel({ progress, claimed, onClaim, onClose }: VillageOrderPanelProps) {
  return (
    <View accessibilityViewIsModal style={styles.overlay}>
      <View style={styles.card}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>×</Text>
        </Pressable>
        <PixelSprite sprite="npc" size={40} />
        <Text style={styles.title}>Recado da vila</Text>
        <Text style={styles.note}>“Estamos preparando a feira. Você pode trazer 3 produtos da fazenda?”</Text>
        <Text style={styles.progress}>Cesta: {Math.min(progress, 3)}/3 produtos</Text>
        <AppButton
          label={claimed ? 'Pedido entregue!' : 'Entregar · ganhar 20 moedas'}
          emoji="📮"
          onPress={onClaim}
          color="#63834A"
          disabled={claimed || progress < 3}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 30, elevation: 30, backgroundColor: 'rgba(24,37,29,0.42)', alignItems: 'center', justifyContent: 'center', padding: 18 },
  card: { width: '100%', maxWidth: 340, alignItems: 'center', backgroundColor: '#F3E4BD', borderColor: '#77543A', borderWidth: 4, padding: 18 },
  close: { position: 'absolute', right: 5, top: 3, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#674D37', fontSize: 24, fontWeight: '900' },
  title: { color: '#3F5037', fontSize: 15, fontWeight: '900', marginTop: 5 },
  note: { color: '#61523C', fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 8 },
  progress: { color: '#78613F', fontSize: 10, fontWeight: '800', marginVertical: 9 },
});
