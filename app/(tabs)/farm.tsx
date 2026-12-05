import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { FarmPlot } from '@/components/FarmPlot';
import { MathModal } from '@/components/MathModal';
import { TopBar } from '@/components/TopBar';
import { useFarm } from '@/hooks/useFarm';

export default function FarmScreen() {
  const { farm, now, loading, error, plant, harvest, buySeeds, sellCarrots } = useFarm();
  const [shopOpen, setShopOpen] = useState(false);
  const [notice, setNotice] = useState('');

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.loadingEmoji}>🌱</Text>
          <Text style={styles.loadingText}>Preparando sua fazenda...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !farm) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.loadingEmoji}>😟</Text>
          <Text style={styles.loadingText}>Não foi possível carregar sua fazenda.</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const readyCount = farm.plots.filter((plot) => plot !== null && now - plot.plantedAt >= 20_000).length;
  const plantedCount = farm.plots.filter((plot) => plot !== null).length;
  const xpInLevel = farm.xp % 20;

  const handlePlotPress = (index: number) => {
    const plot = farm.plots[index];
    if (!plot) {
      if (farm.seeds > 0) {
        plant(index);
        setNotice('Sementinha plantada! 🌱');
      } else {
        setNotice('Pegue mais sementes na lojinha! 🛒');
      }
      return;
    }

    if (now - plot.plantedAt >= 20_000) {
      harvest(index);
      setNotice('Oba! Cenoura colhida: +5 XP ⭐');
    } else {
      const secondsLeft = Math.ceil((20_000 - (now - plot.plantedAt)) / 1000);
      setNotice(`Sua cenoura está crescendo! ${secondsLeft}s 🌱`);
    }
  };

  const handleBuySeeds = () => {
    buySeeds();
    setShopOpen(false);
    setNotice('Sementes novinhas para sua fazenda! 🥕');
  };

  const handleSell = () => {
    const sold = sellCarrots();
    if (sold > 0) {
      setNotice(`Você vendeu ${sold} cenoura${sold === 1 ? '' : 's'}! +${sold * 10} moedas 🪙`);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TopBar coins={farm.coins} level={farm.level} />

        <View style={styles.greeting}>
          <View style={styles.greetingCopy}>
            <Text style={styles.greetingTitle}>Que dia lindo, fazendeiro!</Text>
            <Text style={styles.greetingSubtitle}>Sua fazendinha está crescendo 🌼</Text>
          </View>
          <Text style={styles.greetingEmoji}>👩‍🌾</Text>
        </View>

        <View style={styles.xpCard}>
          <View style={styles.xpHeading}>
            <Text style={styles.xpTitle}>Nível {farm.level}</Text>
            <Text style={styles.xpCount}>{xpInLevel}/20 XP</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${(xpInLevel / 20) * 100}%` }]} />
          </View>
        </View>

        <View style={styles.resourceRow}>
          <View style={[styles.resourceCard, { backgroundColor: '#FFF0D7' }]}>
            <Text style={styles.resourceEmoji}>🌱</Text>
            <View>
              <Text style={styles.resourceValue}>{farm.seeds}</Text>
              <Text style={styles.resourceLabel}>sementes</Text>
            </View>
          </View>
          <View style={[styles.resourceCard, { backgroundColor: '#E8F4E7' }]}>
            <Text style={styles.resourceEmoji}>🥕</Text>
            <View>
              <Text style={styles.resourceValue}>{farm.carrots}</Text>
              <Text style={styles.resourceLabel}>cenouras</Text>
            </View>
          </View>
          <View style={[styles.resourceCard, { backgroundColor: '#E8F1FF' }]}>
            <Text style={styles.resourceEmoji}>🪙</Text>
            <View>
              <Text style={styles.resourceValue}>{farm.coins}</Text>
              <Text style={styles.resourceLabel}>moedas</Text>
            </View>
          </View>
        </View>

        {notice ? (
          <Text accessibilityLiveRegion="polite" style={styles.notice}>
            {notice}
          </Text>
        ) : null}

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Horta de cenouras</Text>
            <Text style={styles.sectionSubtitle}>
              Toque num canteiro vazio para plantar.
            </Text>
          </View>
          <Text style={styles.counter}>{plantedCount}/25 🌿</Text>
        </View>

        <View style={styles.garden}>
          {farm.plots.map((plot, index) => (
            <FarmPlot
              key={index}
              plot={plot}
              now={now}
              onPress={() => handlePlotPress(index)}
            />
          ))}
        </View>

        <View style={styles.actionRow}>
          <View style={styles.actionButton}>
            <AppButton label="Comprar sementes" emoji="🛒" onPress={() => setShopOpen(true)} />
          </View>
          <View style={styles.actionButton}>
            <AppButton
              label="Vender cenouras"
              emoji="📦"
              onPress={handleSell}
              color="#E29A37"
              disabled={farm.carrots === 0}
            />
          </View>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipEmoji}>💡</Text>
          <Text style={styles.tipText}>
            {readyCount > 0
              ? `Tem ${readyCount} cenoura${readyCount === 1 ? '' : 's'} prontinha${readyCount === 1 ? '' : 's'} para colher!`
              : 'As cenouras crescem em 20 segundos. Você pode voltar depois!'}
          </Text>
        </View>
      </ScrollView>

      {shopOpen ? (
        <MathModal
          level={farm.level}
          cost={10}
          canAfford={farm.coins >= 10}
          onClose={() => setShopOpen(false)}
          onCorrect={handleBuySeeds}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFEF8' },
  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 26 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  loadingEmoji: { fontSize: 44, marginBottom: 12 },
  loadingText: { color: '#415543', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  errorText: { color: '#A64A3F', fontSize: 12, textAlign: 'center', marginTop: 10 },
  greeting: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  greetingCopy: { flex: 1 },
  greetingTitle: { color: '#344B37', fontSize: 20, fontWeight: '900' },
  greetingSubtitle: { color: '#879184', fontSize: 12, marginTop: 5 },
  greetingEmoji: { fontSize: 39, marginLeft: 8 },
  xpCard: { backgroundColor: '#F3F7E9', padding: 13, borderRadius: 16, marginTop: 15 },
  xpHeading: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  xpTitle: { color: '#466149', fontSize: 12, fontWeight: '800' },
  xpCount: { color: '#82907D', fontSize: 11, fontWeight: '700' },
  progressTrack: { height: 9, backgroundColor: '#DDE8D5', borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#75C66F', borderRadius: 8 },
  resourceRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  resourceCard: { flex: 1, borderRadius: 15, minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, padding: 7 },
  resourceEmoji: { fontSize: 21 },
  resourceValue: { color: '#394B3B', fontSize: 15, fontWeight: '900' },
  resourceLabel: { color: '#7D897D', fontSize: 9, marginTop: 2 },
  notice: { color: '#47764D', backgroundColor: '#EDF7E8', borderRadius: 12, padding: 10, textAlign: 'center', fontSize: 12, fontWeight: '700', marginTop: 12, overflow: 'hidden' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22, marginBottom: 12 },
  sectionTitle: { color: '#344B37', fontSize: 17, fontWeight: '900' },
  sectionSubtitle: { color: '#899288', fontSize: 10, marginTop: 4 },
  counter: { color: '#668067', fontSize: 11, fontWeight: '800' },
  garden: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', backgroundColor: '#E7F1DE', borderRadius: 20, padding: 9, gap: 5 },
  actionRow: { flexDirection: 'row', gap: 9, marginTop: 15 },
  actionButton: { flex: 1 },
  tipCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF5D9', padding: 12, borderRadius: 14, marginTop: 12 },
  tipEmoji: { fontSize: 20, marginRight: 9 },
  tipText: { color: '#796B43', fontSize: 11, lineHeight: 16, flex: 1 },
});
