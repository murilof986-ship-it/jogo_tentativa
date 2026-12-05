import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topLine}>
          <Text style={styles.brand}>MATH FARM</Text>
          <Text style={styles.sun}>☀️</Text>
        </View>

        <LinearGradient
          colors={['#9EE6B1', '#D6F4A8', '#FFF2AE']}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.cloudOne} />
          <View style={styles.cloudTwo} />
          <Text style={styles.heroEyebrow}>APRENDER É UMA AVENTURA!</Text>
          <Text style={styles.heroTitle}>Sua fazenda{'\n'}está esperando</Text>
          <Text style={styles.heroText}>Plante, colha e descubra a magia dos números.</Text>
          <Text style={styles.farmScene}>🏡　🌳　🐔　🌻</Text>
          <View style={styles.heroButton}>
            <AppButton
              label="Vamos jogar!"
              emoji="🌱"
              onPress={() => router.push('/farm')}
              color="#39894F"
            />
          </View>
        </LinearGradient>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeEmoji}>👩‍🌾</Text>
          <View style={styles.welcomeCopy}>
            <Text style={styles.welcomeTitle}>Oi, fazendeiro!</Text>
            <Text style={styles.welcomeText}>
              Cada continha ajuda sua fazenda a crescer. Vamos nessa?
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Sua aventura começa aqui</Text>
        <View style={styles.steps}>
          <View style={[styles.stepCard, { backgroundColor: '#FFF0D7' }]}>
            <Text style={styles.stepEmoji}>🛒</Text>
            <Text style={styles.stepTitle}>Pegue sementes</Text>
            <Text style={styles.stepText}>Resolva uma continha</Text>
          </View>
          <View style={[styles.stepCard, { backgroundColor: '#E7F5E9' }]}>
            <Text style={styles.stepEmoji}>🥕</Text>
            <Text style={styles.stepTitle}>Cuide do jardim</Text>
            <Text style={styles.stepText}>Plante e espere crescer</Text>
          </View>
          <View style={[styles.stepCard, { backgroundColor: '#E8F1FF' }]}>
            <Text style={styles.stepEmoji}>⭐</Text>
            <Text style={styles.stepTitle}>Ganhe recompensas</Text>
            <Text style={styles.stepText}>Colha moedas e XP</Text>
          </View>
        </View>

        <Text style={styles.footer}>Feito com carinho para pequenos fazendeiros 💚</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFEF8' },
  content: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 24 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  brand: { color: '#34784A', fontSize: 15, fontWeight: '900', letterSpacing: 2 },
  sun: { fontSize: 25 },
  hero: { borderRadius: 28, padding: 23, minHeight: 342, overflow: 'hidden', justifyContent: 'center' },
  cloudOne: { position: 'absolute', width: 120, height: 48, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.28)', top: 26, right: -15 },
  cloudTwo: { position: 'absolute', width: 80, height: 33, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.25)', top: 65, left: -24 },
  heroEyebrow: { color: '#477B4D', fontSize: 10, fontWeight: '900', letterSpacing: 1.4 },
  heroTitle: { color: '#244C33', fontSize: 34, fontWeight: '900', lineHeight: 39, marginTop: 9 },
  heroText: { color: '#49684A', fontSize: 14, lineHeight: 21, marginTop: 10, maxWidth: 250 },
  farmScene: { fontSize: 35, marginTop: 17, marginBottom: 14 },
  heroButton: { alignSelf: 'flex-start', minWidth: 190 },
  welcomeCard: { flexDirection: 'row', alignItems: 'center', marginTop: 17, padding: 16, borderRadius: 20, backgroundColor: '#F3F8E9' },
  welcomeEmoji: { fontSize: 37, marginRight: 13 },
  welcomeCopy: { flex: 1 },
  welcomeTitle: { color: '#314A35', fontSize: 16, fontWeight: '800' },
  welcomeText: { color: '#718071', fontSize: 12, lineHeight: 17, marginTop: 3 },
  sectionTitle: { color: '#344B37', fontSize: 17, fontWeight: '900', marginTop: 23, marginBottom: 12 },
  steps: { flexDirection: 'row', gap: 9 },
  stepCard: { flex: 1, minHeight: 119, borderRadius: 17, padding: 11 },
  stepEmoji: { fontSize: 24 },
  stepTitle: { color: '#3D5140', fontSize: 11, fontWeight: '800', marginTop: 8 },
  stepText: { color: '#758075', fontSize: 10, marginTop: 4, lineHeight: 14 },
  footer: { color: '#9BA399', textAlign: 'center', fontSize: 11, marginTop: 22 },
});
