import { Pressable, StyleSheet, Text, View } from 'react-native';

type AppButtonProps = {
  label: string;
  emoji?: string;
  onPress: () => void;
  color?: string;
  disabled?: boolean;
};

export function AppButton({
  label,
  emoji,
  onPress,
  color = '#39894F',
  disabled = false,
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: disabled ? '#B7C0B5' : color,
          opacity: pressed ? 0.92 : 1,
          transform: [{ translateY: pressed ? 1 : 0 }, { scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View pointerEvents="none" style={styles.buttonShine} />
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, borderRadius: 19, borderWidth: 1, borderColor: 'rgba(255,255,255,0.65)', paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, overflow: 'hidden', shadowColor: '#315B3B', shadowOpacity: 0.2, shadowRadius: 9, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  buttonShine: { position: 'absolute', top: 3, left: 10, right: 10, height: 11, borderTopLeftRadius: 20, borderTopRightRadius: 20, backgroundColor: 'rgba(255,255,255,0.16)' },
  emoji: { fontSize: 18, textShadowColor: 'rgba(71,68,33,0.2)', textShadowRadius: 4 },
  label: { color: '#FFFFFF', fontSize: 12, fontWeight: '900', textAlign: 'center', textShadowColor: 'rgba(49,67,42,0.24)', textShadowRadius: 3 },
});
