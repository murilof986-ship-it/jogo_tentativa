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
          <Text pointerEvents="none" style={styles.heroSparkleOne}>✦</Text>
          <Text pointerEvents="none" style={styles.heroSparkleTwo}>✧</Text>
          <Text pointerEvents="none" style={styles.heroButterfly}>🦋</Text>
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
  safeArea: { flex: 1, backgroundColor: '#F0F9E8' },
  content: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 24 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  brand: { color: '#34784A', fontSize: 15, fontWeight: '900', letterSpacing: 2, textShadowColor: 'rgba(255,255,255,0.8)', textShadowRadius: 5 },
  sun: { fontSize: 25 },
  hero: { borderRadius: 32, borderWidth: 2, borderColor: 'rgba(255,255,255,0.78)', padding: 23, minHeight: 342, overflow: 'hidden', justifyContent: 'center', shadowColor: '#5D9C6C', shadowOpacity: 0.22, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 7 },
  cloudOne: { position: 'absolute', width: 120, height: 48, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.34)', top: 26, right: -15 },
  cloudTwo: { position: 'absolute', width: 80, height: 33, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.3)', top: 65, left: -24 },
  heroSparkleOne: { position: 'absolute', top: 26, right: 91, color: '#FFF5B0', fontSize: 23, textShadowColor: '#FFFFFF', textShadowRadius: 12 },
  heroSparkleTwo: { position: 'absolute', top: 100, right: 38, color: '#FFF8D6', fontSize: 18, textShadowColor: '#FFFFFF', textShadowRadius: 10 },
  heroButterfly: { position: 'absolute', top: 118, right: 74, fontSize: 22, opacity: 0.82 },
  heroEyebrow: { color: '#477B4D', fontSize: 10, fontWeight: '900', letterSpacing: 1.4 },
  heroTitle: { color: '#244C33', fontSize: 34, fontWeight: '900', lineHeight: 39, marginTop: 9 },
  heroText: { color: '#49684A', fontSize: 14, lineHeight: 21, marginTop: 10, maxWidth: 250 },
  farmScene: { fontSize: 37, marginTop: 17, marginBottom: 14, textShadowColor: 'rgba(71,110,66,0.22)', textShadowRadius: 8 },
  heroButton: { alignSelf: 'flex-start', minWidth: 190 },
  welcomeCard: { flexDirection: 'row', alignItems: 'center', marginTop: 17, padding: 16, borderRadius: 23, borderWidth: 1, borderColor: 'rgba(255,255,255,0.85)', backgroundColor: 'rgba(255,255,248,0.78)', shadowColor: '#5E8B5C', shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  welcomeEmoji: { fontSize: 37, marginRight: 13 },
  welcomeCopy: { flex: 1 },
  welcomeTitle: { color: '#314A35', fontSize: 16, fontWeight: '800' },
  welcomeText: { color: '#718071', fontSize: 12, lineHeight: 17, marginTop: 3 },
  sectionTitle: { color: '#344B37', fontSize: 17, fontWeight: '900', marginTop: 23, marginBottom: 12 },
  steps: { flexDirection: 'row', gap: 9 },
  stepCard: { flex: 1, minHeight: 119, borderRadius: 21, borderWidth: 1, borderColor: 'rgba(255,255,255,0.72)', padding: 11, shadowColor: '#587B56', shadowOpacity: 0.12, shadowRadius: 9, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  stepEmoji: { fontSize: 24 },
  stepTitle: { color: '#3D5140', fontSize: 11, fontWeight: '800', marginTop: 8 },
  stepText: { color: '#758075', fontSize: 10, marginTop: 4, lineHeight: 14 },
  footer: { color: '#9BA399', textAlign: 'center', fontSize: 11, marginTop: 22 },
});
