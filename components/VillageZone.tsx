import { Pressable, StyleSheet, Text, View, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';

import { FantasyBuilding } from '@/components/FantasyBuilding';

type VillageZoneProps = {
  isNight: boolean;
  onInteract: (name: string, pageX: number, pageY: number) => void;
  style?: StyleProp<ViewStyle>;
};

export function VillageZone({ isNight, onInteract, style }: VillageZoneProps) {
  const interact = (name: string, event: GestureResponderEvent) => {
    event.stopPropagation();
    onInteract(name, event.nativeEvent.pageX, event.nativeEvent.pageY);
  };

  return (
    <View style={[styles.zone, style]}>
      <View pointerEvents="none" style={styles.square} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Mercado da vila"
        onPress={(event) => interact('mercado', event)}
        style={[styles.place, styles.market]}
      >
        <FantasyBuilding kind="barn" label="MERCADO" isNight={isNight} style={styles.placeBuilding} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Casa da vila"
        onPress={(event) => interact('a casa', event)}
        style={[styles.place, styles.house]}
      >
        <FantasyBuilding kind="home" label="CASA" isNight={isNight} style={styles.placeBuilding} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Praça da vila"
        onPress={(event) => interact('a praça', event)}
        style={[styles.place, styles.garden]}
      >
        <FantasyBuilding kind="garden" label="PRAÇA" isNight={isNight} style={styles.placeBuilding} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Mural de recados"
        onPress={(event) => interact('o mural de recados', event)}
        style={[styles.place, styles.board]}
      >
        <View style={styles.noticeBoard}>
          <Text style={styles.boardEmoji}>📋</Text>
          <Text style={styles.boardLabel}>RECADOS</Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Moradora da vila"
        onPress={(event) => interact('a moradora', event)}
        style={styles.villager}
      >
        <Text style={styles.villagerEmoji}>👩‍🌾</Text>
        <Text style={styles.villagerLabel}>MORADORA</Text>
      </Pressable>

      <View pointerEvents="none" style={styles.welcomeSign}>
        <Text style={styles.signText}>VILA DA FAZENDA</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  zone: { position: 'absolute', overflow: 'visible' },
  square: { position: 'absolute', left: '14%', right: '14%', top: '19%', bottom: '19%', borderRadius: 999, backgroundColor: 'rgba(255,230,174,0.2)', borderWidth: 3, borderColor: 'rgba(255,245,210,0.38)' },
  place: { position: 'absolute', width: '21%', height: 67, alignItems: 'center', justifyContent: 'center' },
  placeBuilding: { width: '100%', height: 63 },
  market: { left: '4%', top: '3%' },
  house: { left: '74%', top: '3%' },
  garden: { left: '4%', bottom: '3%' },
  board: { left: '74%', bottom: '3%' },
  noticeBoard: { width: 66, height: 48, borderRadius: 9, backgroundColor: '#D5A76D', borderWidth: 2, borderColor: '#8C6443', alignItems: 'center', justifyContent: 'center', shadowColor: '#405A38', shadowOpacity: 0.22, shadowRadius: 4, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  boardEmoji: { fontSize: 22 },
  boardLabel: { color: '#FFF8E3', fontSize: 6, fontWeight: '900' },
  villager: { position: 'absolute', left: '43%', top: '38%', minWidth: 54, alignItems: 'center', justifyContent: 'center' },
  villagerEmoji: { fontSize: 25, textShadowColor: 'rgba(61,74,47,0.35)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 3 },
  villagerLabel: { color: '#355C3D', fontSize: 6, fontWeight: '900', textShadowColor: 'rgba(255,255,255,0.8)', textShadowRadius: 3 },
  welcomeSign: { position: 'absolute', left: '39%', top: '5%', minWidth: 90, alignItems: 'center', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 9, backgroundColor: 'rgba(255,249,225,0.82)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)' },
  signText: { color: '#496846', fontSize: 7, fontWeight: '900', letterSpacing: 0.7 },
});
