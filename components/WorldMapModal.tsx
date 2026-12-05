import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Point = { x: number; y: number };

type WorldMapModalProps = {
  visible: boolean;
  mapSize: Point;
  playerPosition: Point | null;
  onClose: () => void;
};

export function WorldMapModal({ visible, mapSize, playerPosition, onClose }: WorldMapModalProps) {
  const markerPosition =
    playerPosition && mapSize.x > 0 && mapSize.y > 0
      ? {
          left: `${(playerPosition.x / mapSize.x) * 100}%`,
          top: `${(playerPosition.y / mapSize.y) * 100}%`,
        }
      : null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fechar mapa"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.panel}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>🗺 MAPA DO MUNDO</Text>
              <Text style={styles.subtitle}>A fazenda e a vila estão conectadas por este caminho.</Text>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Fechar mapa" onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          <View style={styles.mapFrame}>
            <LinearGradient colors={['#9DDC78', '#7FC96B', '#69B96C']} style={StyleSheet.absoluteFill} />
            <View style={styles.path} />
            <View style={styles.farmRegion}>
              <Text style={styles.regionTitle}>🏡 FAZENDA</Text>
              <Text style={styles.landmarks}>🌱 Horta　🐄 Animais　🌾 Celeiro</Text>
            </View>
            <View style={styles.villageRegion}>
              <Text style={styles.regionTitle}>🏘 VILA</Text>
              <Text style={styles.landmarks}>🏪 Mercado　📋 Recados</Text>
            </View>
            <Text pointerEvents="none" style={[styles.trees, styles.treesLeft]}>🌳　🌲　🌳</Text>
            <Text pointerEvents="none" style={[styles.trees, styles.treesRight]}>🌲　🌳　🌲</Text>
            {markerPosition ? (
              <View pointerEvents="none" style={[styles.playerMarker, markerPosition]}>
                <View style={styles.markerDot} />
                <Text style={styles.markerLabel}>VOCÊ</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.footer}>
            <View style={styles.legendDot} />
            <Text style={styles.legendText}>Sua posição atual</Text>
            <Text style={styles.footerHint}>Explore com o joystick. Feche o mapa para continuar.</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 18, backgroundColor: 'rgba(27,48,36,0.52)' },
  panel: { width: '92%', maxWidth: 760, height: '82%', maxHeight: 450, borderRadius: 22, padding: 14, backgroundColor: '#FFF9E8', borderWidth: 2, borderColor: '#FFFDF4', shadowColor: '#203D2D', shadowOpacity: 0.3, shadowRadius: 15, shadowOffset: { width: 0, height: 7 }, elevation: 10 },
  header: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 8 },
  title: { color: '#426647', fontSize: 13, fontWeight: '900', letterSpacing: 0.7 },
  subtitle: { color: '#73836A', fontSize: 8, fontWeight: '700', marginTop: 3 },
  closeButton: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F6DDBA', borderWidth: 1, borderColor: '#E8C697' },
  closeText: { color: '#785C40', fontSize: 14, fontWeight: '900' },
  mapFrame: { flex: 1, position: 'relative', overflow: 'hidden', borderRadius: 16, borderWidth: 2, borderColor: '#E5C98F' },
  path: { position: 'absolute', left: '28%', top: '48%', width: '43%', height: 15, borderRadius: 10, backgroundColor: '#E8C58B', borderTopWidth: 2, borderBottomWidth: 2, borderColor: '#FFF0C9' },
  farmRegion: { position: 'absolute', left: '2%', top: '26%', width: '30%', height: '48%', alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: 'rgba(255,249,221,0.89)', borderWidth: 2, borderColor: '#E4D297', padding: 6 },
  villageRegion: { position: 'absolute', right: '2%', top: '26%', width: '30%', height: '48%', alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: 'rgba(255,249,221,0.89)', borderWidth: 2, borderColor: '#E4D297', padding: 6 },
  regionTitle: { color: '#436746', fontSize: 11, fontWeight: '900', textAlign: 'center' },
  landmarks: { color: '#5E7657', fontSize: 7, fontWeight: '800', textAlign: 'center', marginTop: 5 },
  trees: { position: 'absolute', fontSize: 15, opacity: 0.92 },
  treesLeft: { left: '35%', top: '22%' },
  treesRight: { right: '35%', bottom: '20%' },
  playerMarker: { position: 'absolute', alignItems: 'center', marginLeft: -11, marginTop: -11, zIndex: 2 },
  markerDot: { width: 17, height: 17, borderRadius: 9, backgroundColor: '#F26659', borderWidth: 3, borderColor: '#FFF9E8', shadowColor: '#713B36', shadowOpacity: 0.4, shadowRadius: 4, elevation: 3 },
  markerLabel: { color: '#743E38', fontSize: 6, fontWeight: '900', marginTop: 1, textShadowColor: '#FFF9E8', textShadowRadius: 3 },
  footer: { minHeight: 24, flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 7 },
  legendDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#F26659', borderWidth: 1, borderColor: '#FFF' },
  legendText: { color: '#5C6E55', fontSize: 7, fontWeight: '800' },
  footerHint: { flex: 1, color: '#83907B', textAlign: 'right', fontSize: 7, fontWeight: '700' },
});
