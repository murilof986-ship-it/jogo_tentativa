import { Pressable, StyleSheet, Text } from 'react-native';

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
        { backgroundColor: disabled ? '#B7C0B5' : color, opacity: pressed ? 0.86 : 1 },
      ]}
    >
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, borderRadius: 16, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  emoji: { fontSize: 17 },
  label: { color: '#FFFFFF', fontSize: 12, fontWeight: '900', textAlign: 'center' },
});
