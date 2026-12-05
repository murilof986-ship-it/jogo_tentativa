import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';

type FarmVillagerProps = {
  name: string;
  outfit: string;
  hair: string;
  onPress: (name: string, pageX: number, pageY: number) => void;
  style?: StyleProp<ViewStyle>;
};

export function FarmVillager({ name, outfit, hair, onPress, style }: FarmVillagerProps) {
  const [walk] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(walk, { toValue: 1, duration: 2100, useNativeDriver: true }),
      Animated.timing(walk, { toValue: 0, duration: 2100, useNativeDriver: true }),
    ]));
    animation.start();
    return () => animation.stop();
  }, [walk]);
  const stroll = walk.interpolate({ inputRange: [0, 1], outputRange: [-12, 12] });
  const bob = walk.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, -2, 0] });
  const talk = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onPress(name, event.nativeEvent.pageX, event.nativeEvent.pageY);
  };

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Conversar com ${name}`} onPress={talk} style={[styles.position, style]}>
      <Animated.View style={{ alignItems: 'center', transform: [{ translateX: stroll }, { translateY: bob }] }}>
        <View style={styles.shadow} />
        <View style={[styles.head, { backgroundColor: '#E9B88B' }]}>
          <View style={[styles.hair, { backgroundColor: hair }]} />
          <View style={styles.eye} />
        </View>
        <View style={[styles.body, { backgroundColor: outfit }]}>
          <View style={styles.armLeft} /><View style={styles.armRight} />
        </View>
        <View style={styles.legs}><View style={styles.leg} /><View style={styles.leg} /></View>
      </Animated.View>
      <View style={styles.label}><Text style={styles.name}>{name}</Text></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  position: { position: 'absolute', width: 62, height: 82, alignItems: 'center', justifyContent: 'flex-end', zIndex: 3 },
  shadow: { position: 'absolute', bottom: 2, width: 37, height: 7, borderRadius: 8, backgroundColor: 'rgba(54,70,44,0.22)' },
  head: { position: 'absolute', top: 3, width: 22, height: 23, borderRadius: 12, borderWidth: 1, borderColor: '#A86C4B', zIndex: 2 },
  hair: { position: 'absolute', left: 1, top: -1, width: 18, height: 8, borderRadius: 8 },
  eye: { position: 'absolute', right: 5, top: 10, width: 2, height: 3, borderRadius: 2, backgroundColor: '#49372B' },
  body: { position: 'absolute', top: 24, width: 25, height: 31, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(65,64,52,0.28)' },
  armLeft: { position: 'absolute', left: -5, top: 5, width: 6, height: 24, borderRadius: 4, backgroundColor: '#E6B587', transform: [{ rotate: '9deg' }] },
  armRight: { position: 'absolute', right: -5, top: 5, width: 6, height: 24, borderRadius: 4, backgroundColor: '#E6B587', transform: [{ rotate: '-9deg' }] },
  legs: { position: 'absolute', top: 53, flexDirection: 'row', gap: 8 },
  leg: { width: 7, height: 17, borderRadius: 3, backgroundColor: '#604B39' },
  label: { paddingHorizontal: 5, paddingVertical: 2, marginTop: 2, borderRadius: 7, backgroundColor: 'rgba(255,249,221,0.92)' },
  name: { color: '#516449', fontSize: 7, fontWeight: '900' },
});
