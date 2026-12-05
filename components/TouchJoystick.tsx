import { Animated, StyleSheet, View } from 'react-native';

type TouchJoystickProps = {
  origin: { x: number; y: number } | null;
  offset: Animated.ValueXY;
};

const SIZE = 92;

export function TouchJoystick({ origin, offset }: TouchJoystickProps) {
  if (!origin) return null;

  return (
    <View pointerEvents="none" style={[styles.base, { left: origin.x - SIZE / 2, top: origin.y - SIZE / 2 }]}>
      <Animated.View style={[styles.knob, { transform: [{ translateX: offset.x }, { translateY: offset.y }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    position: 'absolute',
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9,
  },
  knob: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,248,218,0.82)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
  },
});
