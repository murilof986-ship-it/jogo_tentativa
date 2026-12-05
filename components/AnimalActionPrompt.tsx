import { Pressable, StyleSheet, Text, View } from 'react-native';

type AnimalActionPromptProps = {
  animalName: string;
  onFeed: () => void;
  onCollect: () => void;
  onClose: () => void;
};

export function AnimalActionPrompt({ animalName, onFeed, onCollect, onClose }: AnimalActionPromptProps) {
  return (
    <View style={styles.scrim}>
      <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={StyleSheet.absoluteFill} />
      <View style={styles.card}>
        <Text style={styles.eyebrow}>UM MOMENTO NA FAZENDA</Text>
        <Text style={styles.title}>{animalName} está por perto</Text>
        <Text style={styles.body}>O que você gostaria de fazer?</Text>
        <View style={styles.actions}>
          <Pressable accessibilityRole="button" onPress={onFeed} style={[styles.action, styles.feed]}>
            <Text style={styles.emoji}>🥬</Text><Text style={styles.actionLabel}>Alimentar</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onCollect} style={[styles.action, styles.collect]}>
            <Text style={styles.emoji}>✨</Text><Text style={styles.actionLabel}>Coletar</Text>
          </Pressable>
        </View>
        <Pressable accessibilityRole="button" onPress={onClose} style={styles.cancel}><Text style={styles.cancelText}>Agora não</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill, zIndex: 20, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(36,54,39,0.34)' },
  card: { width: '100%', maxWidth: 360, padding: 20, borderRadius: 26, backgroundColor: '#FFF9E9', borderWidth: 2, borderColor: '#EAD49C', shadowColor: '#344D37', shadowOpacity: 0.24, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 12 },
  eyebrow: { color: '#A27E41', fontSize: 9, fontWeight: '900', letterSpacing: 1.1, textAlign: 'center' },
  title: { marginTop: 8, color: '#3F6248', fontSize: 20, fontWeight: '900', textAlign: 'center' },
  body: { marginTop: 4, color: '#74806A', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 9, marginTop: 18 },
  action: { flex: 1, minHeight: 68, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.86)', alignItems: 'center', justifyContent: 'center' },
  feed: { backgroundColor: '#B8E39A' }, collect: { backgroundColor: '#F5D885' },
  emoji: { fontSize: 22 }, actionLabel: { marginTop: 3, color: '#405D42', fontSize: 11, fontWeight: '900' },
  cancel: { alignSelf: 'center', paddingHorizontal: 14, paddingVertical: 9, marginTop: 7 },
  cancelText: { color: '#82907A', fontSize: 11, fontWeight: '800' },
});
