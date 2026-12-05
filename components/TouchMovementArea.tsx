import { useRef, useState, type ReactNode } from 'react';
import {
  StyleSheet,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
} from 'react-native';

type JoystickPosition = { x: number; y: number; dx: number; dy: number };

type TouchMovementAreaProps = {
  children: ReactNode;
  onMove: (dx: number, dy: number) => void;
};

const MOVEMENT_THRESHOLD = 9;
const JOYSTICK_RADIUS = 42;
const MOVEMENT_INTERVAL = 90;

export function TouchMovementArea({ children, onMove }: TouchMovementAreaProps) {
  const { width, height } = useWindowDimensions();
  const lastStepAt = useRef(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [joystick, setJoystick] = useState<JoystickPosition | null>(null);

  const getTouch = (event: GestureResponderEvent) => (
    event.nativeEvent.touches[0] ?? event.nativeEvent.changedTouches[0]
  );

  const recordTouchStart = (event: GestureResponderEvent) => {
    const touch = getTouch(event);
    if (touch) start.current = { x: touch.pageX, y: touch.pageY };
  };

  const shouldHandleMovement = (event: GestureResponderEvent) => {
    const origin = start.current;
    const touch = getTouch(event);
    if (!origin || !touch || origin.x >= width / 2) return false;
    return Math.hypot(touch.pageX - origin.x, touch.pageY - origin.y) >= MOVEMENT_THRESHOLD;
  };

  const beginMovement = () => {
    const origin = start.current;
    if (!origin) return;
    setJoystick({
      x: Math.max(38, Math.min(width - 38, origin.x)),
      y: Math.max(38, Math.min(height - 38, origin.y)),
      dx: 0,
      dy: 0,
    });
    lastStepAt.current = 0;
  };

  const move = (event: GestureResponderEvent) => {
    const origin = start.current;
    const touch = getTouch(event);
    if (!origin || !touch) return;

    const dx = touch.pageX - origin.x;
    const dy = touch.pageY - origin.y;
    const distance = Math.hypot(dx, dy);
    if (distance < MOVEMENT_THRESHOLD) return;

    setJoystick((current) => current ? { ...current, dx, dy } : current);

    const now = Date.now();
    if (now - lastStepAt.current < MOVEMENT_INTERVAL) return;
    lastStepAt.current = now;

    const intensity = Math.min(1, distance / JOYSTICK_RADIUS);
    onMove((dx / distance) * intensity, (dy / distance) * intensity);
  };

  const stopMovement = () => {
    start.current = null;
    setJoystick(null);
  };

  const knobX = joystick
    ? Math.max(-JOYSTICK_RADIUS, Math.min(JOYSTICK_RADIUS, joystick.dx))
    : 0;
  const knobY = joystick
    ? Math.max(-JOYSTICK_RADIUS, Math.min(JOYSTICK_RADIUS, joystick.dy))
    : 0;

  return (
    <View
      style={styles.container}
      onTouchStart={recordTouchStart}
      onMoveShouldSetResponderCapture={shouldHandleMovement}
      onResponderGrant={beginMovement}
      onResponderMove={move}
      onResponderRelease={stopMovement}
      onResponderTerminate={stopMovement}
      onResponderTerminationRequest={() => false}
    >
      {children}
      {joystick ? (
        <View
          pointerEvents="none"
          style={[styles.joystick, { left: joystick.x, top: joystick.y }]}
        >
          <View style={[styles.knob, { transform: [{ translateX: knobX }, { translateY: knobY }] }]} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  joystick: {
    position: 'absolute',
    width: 84,
    height: 84,
    marginLeft: -42,
    marginTop: -42,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: '#D8BC7B',
    backgroundColor: 'rgba(57,75,47,0.52)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
    elevation: 50,
  },
  knob: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F3E4BD',
    backgroundColor: '#9AAE6B',
  },
});
