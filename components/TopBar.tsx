import { StyleSheet, Text, View } from 'react-native';

type TopBarProps = { coins: number; level: number };

export function TopBar({ coins, level }: TopBarProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.brand}>MATH FARM</Text>
        <Text style={styles.tagline}>Um campo cheio de descobertas</Text>
      </View>
      <View style={styles.stats}>
        <Text style={styles.coinPill}>🪙 {coins}</Text>
        <Text style={styles.levelPill}>⭐ {level}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: '#34784A', fontSize: 15, fontWeight: '900', letterSpacing: 1.5 },
  tagline: { color: '#9AA194', fontSize: 10, marginTop: 3 },
  stats: { flexDirection: 'row', gap: 6 },
  coinPill: { backgroundColor: '#FFF0C8', color: '#886722', borderRadius: 13, paddingHorizontal: 9, paddingVertical: 7, fontSize: 12, fontWeight: '800', overflow: 'hidden' },
  levelPill: { backgroundColor: '#EFF3DE', color: '#587045', borderRadius: 13, paddingHorizontal: 9, paddingVertical: 7, fontSize: 12, fontWeight: '800', overflow: 'hidden' },
});
