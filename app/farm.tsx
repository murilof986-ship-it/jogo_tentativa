import { useEffect, useRef, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { AnimalPen } from '@/components/AnimalPen';
import { AppButton } from '@/components/AppButton';
import { FarmPlot } from '@/components/FarmPlot';
import { MathModal } from '@/components/MathModal';
import { SeedPickerModal } from '@/components/SeedPickerModal';
import { useFarm } from '@/hooks/useFarm';
import { useFarmSounds } from '@/hooks/useFarmSounds';
import type { AnimalId, CropId, Operation } from '@/types/farm';
import { ANIMAL_IDS } from '@/utils/constants';
import { ANIMALS, CROPS } from '@/utils/farmCatalog';

type Challenge = {
  id: number;
  operation: Operation;
  title: string;
  emoji: string;
  description: string;
  onCorrect: () => void;
};

export default function FarmScreen() {
  const { width } = useWindowDimensions();
  const {
    farm,
    now,
    loading,
    error,
    plant,
    water,
    harvest,
    buySeeds,
    feedAnimal,
    collectAnimal,
    sellProducts,
  } = useFarm();
  const playSound = useFarmSounds();
  const [seedPickerOpen, setSeedPickerOpen] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState<number | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [notice, setNotice] = useState('');
  const [rainy, setRainy] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const challengeId = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => setRainy((current) => !current), 45_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const showChallenge = (
    operation: Operation,
    title: string,
    emoji: string,
    description: string,
    onCorrect: () => void,
  ) => {
    challengeId.current += 1;
    setChallenge({ id: challengeId.current, operation, title, emoji, description, onCorrect });
  };

  const playFarmSound = (sound: Parameters<typeof playSound>[0]) => {
    if (soundOn) {
      playSound(sound).catch(() => setNotice('A fazenda está bem, mas o som não pôde tocar agora.'));
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingEmoji}>🌱</Text>
        <Text style={styles.loadingText}>Preparando sua fazenda...</Text>
      </SafeAreaView>
    );
  }

  if (error || !farm) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingEmoji}>😟</Text>
        <Text style={styles.loadingText}>Não foi possível carregar sua fazenda.</Text>
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  const hour = new Date().getHours();
  const isNight = hour >= 19 || hour < 6;
  const xpInLevel = farm.xp % 20;
  const totalSeeds = Object.values(farm.seeds).reduce((sum, count) => sum + count, 0);
  const totalHarvest = Object.values(farm.inventory).reduce((sum, count) => sum + count, 0);
  const totalProducts = Object.values(farm.products).reduce((sum, count) => sum + count, 0);

  const chooseCrop = (cropId: CropId) => {
    setSeedPickerOpen(false);
    const crop = CROPS[cropId];
    if (farm.seeds[cropId] > 0) {
      showChallenge(
        crop.operation,
        `Plantando ${crop.name.toLowerCase()}`,
        crop.emoji,
        'Resolva para plantar e ajudar sua horta a crescer!',
        () => {
          if (selectedPlot !== null) plant(selectedPlot, cropId);
          setNotice(`${crop.name} plantado! +2 XP 🌱`);
          playFarmSound('plant');
          setSelectedPlot(null);
        },
      );
      return;
    }

    if (farm.coins < 10) {
      setNotice(`Você precisa de 10 moedas para comprar sementes de ${crop.name.toLowerCase()}.`);
      setSelectedPlot(null);
      return;
    }

    showChallenge(
      crop.operation,
      `Sementes de ${crop.name.toLowerCase()}`,
      crop.emoji,
      'Resolva para comprar 5 sementes por 10 moedas.',
      () => {
        buySeeds(cropId);
        setNotice(`Você ganhou 5 sementes de ${crop.name.toLowerCase()}! 🌱`);
        setSelectedPlot(null);
      },
    );
  };

  const pressPlot = (index: number) => {
    const plot = farm.plots[index];
    if (!plot) {
      setSelectedPlot(index);
      setSeedPickerOpen(true);
      return;
    }

    const crop = CROPS[plot.cropId];
    const elapsed = now - plot.plantedAt + plot.wateredMs;
    if (elapsed >= crop.growMs) {
      showChallenge(
        crop.operation,
        `Colhendo ${crop.name.toLowerCase()}`,
        crop.emoji,
        `Uma continha e sua ${crop.name.toLowerCase()} vai para o celeiro!`,
        () => {
          harvest(index);
          setNotice(`${crop.name} guardado no celeiro! +5 XP. Venda para ganhar moedas ✨`);
          playFarmSound('harvest');
        },
      );
      return;
    }

    showChallenge(
      crop.operation,
      `Regando ${crop.name.toLowerCase()}`,
      '💧',
      'Resolva para dar uma ajudinha e acelerar o crescimento!',
      () => {
        water(index);
        setNotice(`${crop.name} regado! A plantinha está crescendo mais rápido 💦`);
      },
    );
  };

  const animalAction = (animalId: AnimalId, action: 'feed' | 'collect') => {
    const animal = ANIMALS[animalId];
    if (action === 'collect' && farm.animals[animalId].hunger >= 90) {
      setNotice(`${animal.name} está com fome. Dê uma mãozinha primeiro 🥬`);
      return;
    }
    showChallenge(
      animal.operation,
      action === 'feed' ? `Cuidando de ${animal.name.toLowerCase()}` : `Recompensa da ${animal.name.toLowerCase()}`,
      animal.emoji,
      action === 'feed'
        ? `Resolva para alimentar ${animal.name.toLowerCase()} e deixá-lo feliz!`
        : `Resolva para coletar ${animal.product}, que vale ${animal.reward} moedas na venda!`,
      () => {
        if (action === 'feed') {
          feedAnimal(animalId);
          setNotice(`${animal.name} alimentado e feliz! +2 XP 💚`);
        } else {
          collectAnimal(animalId);
          setNotice(`${animal.product} coletado! +3 XP ✨`);
        }
        playFarmSound(animalId);
      },
    );
  };

  const handleSell = () => {
    const earned = sellProducts();
    setNotice(earned > 0 ? `Produtos vendidos! Você ganhou ${earned} moedas 🪙` : 'Ainda não há produtos para vender. Colha a horta ou cuide dos animais!');
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: isNight ? '#26364C' : '#83C96F' }]}>
      <StatusBar hidden />
      <LinearGradient
        colors={isNight ? ['#263B60', '#45677C', '#425E47'] : ['#A8DDF3', '#D6F1B5', '#82C76D']}
        locations={[0, 0.52, 0.53]}
        style={StyleSheet.absoluteFill}
      />
      {isNight ? (
        <View pointerEvents="none" style={styles.stars}>
          <Text style={styles.starLine}>✦　·　✧　　　·　✦　　　　✧　·</Text>
        </View>
      ) : null}
      <View style={[styles.ground, { backgroundColor: isNight ? '#405D49' : '#83C96F' }]} />

      <View style={[styles.game, width < 650 && styles.compactGame]}>
        <View style={styles.topBar}>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.brandPill}>
            <Text style={styles.back}>‹ </Text>
            <Text style={styles.brand}>MATH FARM</Text>
          </Pressable>
          <View style={styles.levelPill}>
            <Text style={styles.levelText}>⭐ NÍVEL {farm.level}</Text>
            <View style={styles.xpTrack}>
              <View style={[styles.xpFill, { width: `${(xpInLevel / 20) * 100}%` }]} />
            </View>
            <Text style={styles.xpText}>{xpInLevel}/20 XP</Text>
          </View>
          <View style={styles.statPill}><Text style={styles.statText}>🪙 {farm.coins}</Text></View>
          <View style={styles.statPill}><Text style={styles.statText}>🌱 {totalSeeds}</Text></View>
          <Pressable accessibilityRole="button" onPress={() => setRainy((current) => !current)} style={styles.weatherPill}>
            <Text style={styles.weatherText}>{rainy ? '🌧️ chuva' : isNight ? '🌙 noite' : '☀️ sol'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={soundOn ? 'Desligar sons' : 'Ligar sons'} onPress={() => setSoundOn((current) => !current)} style={styles.soundPill}>
            <Text style={styles.weatherText}>{soundOn ? '🔊' : '🔇'}</Text>
          </Pressable>
        </View>

        <View style={styles.world}>
          <Text pointerEvents="none" style={[styles.tree, styles.treeOne]}>🌳</Text>
          <Text pointerEvents="none" style={[styles.tree, styles.treeTwo]}>🌲</Text>
          <Text pointerEvents="none" style={[styles.tree, styles.treeThree]}>🌳</Text>
          <View pointerEvents="none" style={styles.path} />
          <View style={styles.fieldSide}>
            <View style={styles.buildings}>
              <View style={styles.building}><Text style={styles.buildingEmoji}>🏠</Text><Text style={styles.buildingName}>CASA</Text></View>
              <View style={styles.building}><Text style={styles.buildingEmoji}>🏚️</Text><Text style={styles.buildingName}>CELEIRO</Text></View>
              <View style={styles.building}><Text style={styles.buildingEmoji}>🌻</Text><Text style={styles.buildingName}>JARDIM</Text></View>
              <View style={styles.building}><Text style={styles.buildingEmoji}>{rainy ? '🌧️' : '🪵'}</Text><Text style={styles.buildingName}>FAZENDA</Text></View>
            </View>
            <View style={styles.field}>
              <View style={styles.fieldHeading}>
                <Text style={styles.fieldTitle}>🌾 HORTA</Text>
                <Text style={styles.fieldCount}>🥕 {totalHarvest} colheitas</Text>
              </View>
              <View style={styles.plotGrid}>
                {farm.plots.map((plot, index) => (
                  <FarmPlot key={index} plot={plot} now={now} onPress={() => pressPlot(index)} />
                ))}
              </View>
            </View>
          </View>

          <View style={styles.animalSide}>
            <View style={styles.animalHeading}>
              <Text style={styles.animalHeadingText}>🐾 CANTINHO DOS ANIMAIS</Text>
              <Text style={styles.animalsProducts}>✨ {totalProducts}</Text>
            </View>
            <View style={styles.animalGrid}>
              {ANIMAL_IDS.map((animalId) => (
                <AnimalPen
                  key={animalId}
                  animalId={animalId}
                  animal={farm.animals[animalId]}
                  products={farm.products[animalId]}
                  onFeed={() => animalAction(animalId, 'feed')}
                  onCollect={() => animalAction(animalId, 'collect')}
                />
              ))}
            </View>
          </View>
        </View>

        <View style={styles.bottomBar}>
          <Text numberOfLines={1} style={styles.notice}>
            {notice || (rainy ? 'Chuvinha boa para a horta 🌧️' : 'Toque nos canteiros e nos animais para brincar!')}
          </Text>
          <View style={styles.sellButton}>
            <AppButton
              label="Vender produtos"
              emoji="📦"
              onPress={handleSell}
              color="#D59038"
              disabled={totalHarvest + totalProducts === 0}
            />
          </View>
          <View style={styles.harvestCount}>
            <Text style={styles.harvestCountText}>🌽 {totalHarvest}　🥚 {farm.products.chicken}　🥛 {farm.products.cow}</Text>
          </View>
        </View>
      </View>

      {seedPickerOpen ? (
        <SeedPickerModal
          seeds={farm.seeds}
          onClose={() => {
            setSeedPickerOpen(false);
            setSelectedPlot(null);
          }}
          onSelect={chooseCrop}
        />
      ) : null}
      {challenge ? (
        <MathModal
          key={challenge.id}
          level={farm.level}
          operation={challenge.operation}
          title={challenge.title}
          emoji={challenge.emoji}
          description={challenge.description}
          onClose={() => setChallenge(null)}
          onCorrect={() => {
            challenge.onCorrect();
            setChallenge(null);
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F4E7' },
  loadingEmoji: { fontSize: 38, marginBottom: 8 },
  loadingText: { color: '#415543', fontSize: 15, fontWeight: '800' },
  errorText: { color: '#A64A3F', fontSize: 12, marginTop: 7 },
  safeArea: { flex: 1 },
  ground: { position: 'absolute', top: '39%', left: 0, right: 0, bottom: 0 },
  stars: { position: 'absolute', top: 4, left: '12%', right: 0 },
  starLine: { color: '#FFF5C9', fontSize: 14 },
  game: { flex: 1, paddingHorizontal: 10, paddingVertical: 5 },
  compactGame: { paddingHorizontal: 5 },
  topBar: { height: 43, flexDirection: 'row', alignItems: 'center', gap: 7 },
  brandPill: { minWidth: 120, height: 34, borderRadius: 13, backgroundColor: '#FFFEF0', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  back: { color: '#3E7750', fontSize: 25, fontWeight: '900', lineHeight: 28 },
  brand: { color: '#34784A', fontSize: 11, fontWeight: '900', letterSpacing: 1.1 },
  levelPill: { flex: 1, maxWidth: 195, minWidth: 110, height: 34, borderRadius: 12, backgroundColor: 'rgba(255,255,247,0.94)', paddingHorizontal: 8, justifyContent: 'center' },
  levelText: { color: '#536949', fontSize: 8, fontWeight: '900' },
  xpTrack: { height: 5, borderRadius: 4, backgroundColor: '#E1E9D7', overflow: 'hidden', marginTop: 2 },
  xpFill: { height: '100%', backgroundColor: '#79C56E' },
  xpText: { color: '#879184', fontSize: 6, textAlign: 'right', marginTop: 1 },
  statPill: { height: 31, minWidth: 53, paddingHorizontal: 8, borderRadius: 11, backgroundColor: '#FFFEF0', alignItems: 'center', justifyContent: 'center' },
  statText: { color: '#516045', fontSize: 10, fontWeight: '900' },
  weatherPill: { height: 31, minWidth: 67, borderRadius: 11, backgroundColor: '#FFF2C8', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 7 },
  soundPill: { height: 31, width: 35, borderRadius: 11, backgroundColor: '#FFF2C8', alignItems: 'center', justifyContent: 'center' },
  weatherText: { color: '#71633D', fontSize: 9, fontWeight: '900' },
  world: { flex: 1, flexDirection: 'row', gap: 9, paddingVertical: 3, overflow: 'hidden' },
  tree: { position: 'absolute', fontSize: 25, zIndex: 0, opacity: 0.9 },
  treeOne: { left: 2, top: '40%' },
  treeTwo: { left: '53%', top: 2, fontSize: 20 },
  treeThree: { right: 2, bottom: '40%', fontSize: 21 },
  path: { position: 'absolute', left: '46%', top: '48%', width: '13%', height: 15, backgroundColor: '#D7BC83', borderRadius: 10, transform: [{ rotate: '-12deg' }], opacity: 0.9 },
  fieldSide: { width: '55%', zIndex: 1, justifyContent: 'space-between' },
  buildings: { height: 34, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  building: { minWidth: '18%', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 3 },
  buildingEmoji: { fontSize: 20 },
  buildingName: { color: '#445B3E', fontSize: 7, fontWeight: '900', textShadowColor: 'rgba(255,255,255,0.7)', textShadowRadius: 3 },
  field: { flex: 1, borderRadius: 16, backgroundColor: 'rgba(120,76,45,0.86)', borderWidth: 3, borderColor: '#C8A070', padding: 5, marginBottom: 2 },
  fieldHeading: { height: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 },
  fieldTitle: { color: '#FFF5D9', fontSize: 9, fontWeight: '900' },
  fieldCount: { color: '#F6E9C9', fontSize: 7, fontWeight: '800' },
  plotGrid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'space-between', paddingHorizontal: 2, paddingBottom: 2 },
  animalSide: { flex: 1, zIndex: 1, backgroundColor: 'rgba(97,153,75,0.38)', borderRadius: 16, paddingHorizontal: 5, paddingBottom: 3 },
  animalHeading: { height: 27, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 3 },
  animalHeadingText: { color: '#355C3D', fontSize: 9, fontWeight: '900' },
  animalsProducts: { color: '#FFF5D1', fontSize: 9, fontWeight: '900' },
  animalGrid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'space-between', justifyContent: 'space-between', gap: 5 },
  bottomBar: { height: 41, flexDirection: 'row', alignItems: 'center', gap: 8 },
  notice: { flex: 1, color: '#355840', fontSize: 9, fontWeight: '800', textShadowColor: 'rgba(255,255,255,0.65)', textShadowRadius: 4 },
  sellButton: { width: 142 },
  harvestCount: { minWidth: 125, height: 29, borderRadius: 10, backgroundColor: 'rgba(255,254,240,0.9)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  harvestCountText: { color: '#5D684A', fontSize: 8, fontWeight: '800' },
});
