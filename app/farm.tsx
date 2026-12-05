import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { AnimalActionPanel } from '@/components/AnimalActionPanel';
import { FarmWorld, MAP_SIZE, START_POSITION, type ResourceNode, type WorldPosition } from '@/components/FarmWorld';
import { MathModal } from '@/components/MathModal';
import { PixelSprite, type SpriteId, type ToolId } from '@/components/PixelSprite';
import { SeedPickerModal } from '@/components/SeedPickerModal';
import { TouchMovementArea } from '@/components/TouchMovementArea';
import { VillageOrderPanel } from '@/components/VillageOrderPanel';
import { useFarm } from '@/hooks/useFarm';
import { useFarmSounds } from '@/hooks/useFarmSounds';
import type { AnimalId, CropId, Operation } from '@/types/farm';
import { ANIMALS, CROPS } from '@/utils/farmCatalog';

type Challenge = {
  id: number;
  operation: Operation;
  title: string;
  emoji: string;
  sprite?: SpriteId;
  description: string;
  onCorrect: () => void;
};

const tools: { id: ToolId; label: string }[] = [
  { id: 'seeds', label: 'Sementes' },
  { id: 'hoe', label: 'Enxada' },
  { id: 'wateringCan', label: 'Regador' },
  { id: 'axe', label: 'Machado' },
  { id: 'pickaxe', label: 'Picareta' },
  { id: 'bucket', label: 'Balde' },
];

const seasons = ['Primavera', 'Verão', 'Outono', 'Inverno'];
const climateOrder: ('sun' | 'cloudy' | 'rain')[] = ['sun', 'cloudy', 'rain'];
const climateLabels = { sun: 'Sol', cloudy: 'Nublado', rain: 'Chuva' };
const climateIcons = { sun: '☀', cloudy: '☁', rain: '☂' };

export default function FarmScreen() {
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
    rainGarden,
    clearNode,
    advanceDay,
    claimVillageOrder,
    sellProducts,
  } = useFarm();
  const playSound = useFarmSounds();
  const [player, setPlayer] = useState<WorldPosition>(START_POSITION);
  const [selectedTool, setSelectedTool] = useState<ToolId>('seeds');
  const [selectedCrop, setSelectedCrop] = useState<CropId>('carrot');
  const [selectedPlot, setSelectedPlot] = useState<number | null>(null);
  const [seedPickerOpen, setSeedPickerOpen] = useState(false);
  const [activeAnimal, setActiveAnimal] = useState<AnimalId | null>(null);
  const [missionOpen, setMissionOpen] = useState(false);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [notice, setNotice] = useState('');
  const [soundOn, setSoundOn] = useState(true);
  const [climate, setClimate] = useState<'sun' | 'cloudy' | 'rain'>('sun');
  const [minutes, setMinutes] = useState(8 * 60);
  const clockRef = useRef(8 * 60);
  const challengeId = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      clockRef.current += 5;
      if (clockRef.current >= 24 * 60) {
        clockRef.current = 0;
        advanceDay();
      }
      setMinutes(clockRef.current);
    }, 15_000);
    return () => clearInterval(timer);
  }, [advanceDay]);

  useEffect(() => {
    const timer = setInterval(() => {
      setClimate((current) => climateOrder[(climateOrder.indexOf(current) + 1) % climateOrder.length]);
    }, 90_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (climate !== 'rain') return;
    const timer = setInterval(rainGarden, 15_000);
    return () => clearInterval(timer);
  }, [climate, rainGarden]);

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
    sprite?: SpriteId,
  ) => {
    challengeId.current += 1;
    setChallenge({ id: challengeId.current, operation, title, emoji, sprite, description, onCorrect });
  };

  const playFarmSound = (sound: Parameters<typeof playSound>[0]) => {
    if (soundOn) {
      playSound(sound).catch(() => setNotice('A fazenda está bem, mas o som não pôde tocar agora.'));
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingLabel}>Preparando sua fazenda...</Text>
      </SafeAreaView>
    );
  }

  if (error || !farm) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingLabel}>Não foi possível carregar sua fazenda.</Text>
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  const clockHour = Math.floor(minutes / 60) % 24;
  const clockMinute = minutes % 60;
  const clockLabel = `${String(clockHour).padStart(2, '0')}:${String(clockMinute).padStart(2, '0')}`;
  const xpInLevel = farm.xp % 20;
  const totalHarvest = Object.values(farm.inventory).reduce((sum, count) => sum + count, 0);
  const totalProducts = Object.values(farm.products).reduce((sum, count) => sum + count, 0);
  const missionProgress = totalHarvest + totalProducts;
  const season = seasons[Math.floor((farm.dayCount - 1) / 7) % seasons.length];

  const movePlayer = (dx: number, dy: number) => {
    setPlayer((current) => ({
      x: Math.max(20, Math.min(MAP_SIZE.width - 20, current.x + dx * 12)),
      y: Math.max(20, Math.min(MAP_SIZE.height - 20, current.y + dy * 12)),
    }));
  };

  const chooseCrop = (cropId: CropId) => {
    setSeedPickerOpen(false);
    setSelectedCrop(cropId);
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
        cropId,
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
      cropId,
    );
  };

  const pressPlot = (index: number, position: WorldPosition) => {
    setPlayer(position);
    const plot = farm.plots[index];
    if (!plot) {
      if (selectedTool !== 'seeds' && selectedTool !== 'hoe') {
        setNotice('Equipe o saco de sementes para plantar 🌱');
        return;
      }
      setSelectedPlot(index);
      setSeedPickerOpen(true);
      return;
    }

    const crop = CROPS[plot.cropId];
    const ready = now - plot.plantedAt + plot.wateredMs >= crop.growMs;
    if (ready) {
      showChallenge(
        crop.operation,
        `Colhendo ${crop.name.toLowerCase()}`,
        crop.emoji,
        `Resolva para guardar ${crop.name.toLowerCase()} no celeiro e ganhar experiência.`,
        () => {
          harvest(index);
          setNotice(`${crop.name} guardado no celeiro! +5 XP ✨`);
          playFarmSound('harvest');
        },
        plot.cropId,
      );
      return;
    }

    if (selectedTool !== 'wateringCan') {
      setNotice('Equipe o regador para cuidar desta plantinha 💧');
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
      'wateringCan',
    );
  };

  const beginAnimalAction = (animalId: AnimalId, action: 'feed' | 'collect') => {
    const animal = ANIMALS[animalId];
    setActiveAnimal(null);
    if (action === 'collect' && farm.animals[animalId].hunger >= 90) {
      setNotice(`${animal.name} está com fome. Dê uma mãozinha primeiro.`);
      return;
    }

    showChallenge(
      animal.operation,
      action === 'feed' ? `Cuidando de ${animal.name.toLowerCase()}` : `Recompensa da ${animal.name.toLowerCase()}`,
      animal.emoji,
      action === 'feed'
        ? `Resolva para alimentar ${animal.name.toLowerCase()} e deixá-lo feliz!`
        : `Resolva para coletar ${animal.product}, que vale ${animal.reward} moedas na venda.`,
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
      animalId,
    );
  };

  const pressResource = (node: ResourceNode) => {
    setPlayer({ x: node.x + 14, y: node.y + 28 });
    const requiredTool = node.resource === 'wood' ? 'axe' : 'pickaxe';
    const resourceName = node.resource === 'wood' ? 'madeira' : 'pedra';
    if (selectedTool !== requiredTool) {
      setNotice(`Equipe ${node.resource === 'wood' ? 'o machado' : 'a picareta'} para recolher ${resourceName}.`);
      return;
    }
    showChallenge(
      node.resource === 'wood' ? 'addition' : 'subtraction',
      node.resource === 'wood' ? 'Recolhendo madeira' : 'Quebrando uma pedra',
      node.resource === 'wood' ? '🪓' : '⛏️',
      'Resolva para cuidar dos recursos da fazenda.',
      () => {
        clearNode(node.id, node.resource);
        setNotice(`+1 ${resourceName} e +1 XP!`);
        playFarmSound('harvest');
      },
      node.resource === 'wood' ? 'tree' : 'rock',
    );
  };

  const pressAnimal = (animalId: AnimalId, position: WorldPosition) => {
    setPlayer(position);
    setActiveAnimal(animalId);
  };

  const handleSell = () => {
    const earned = sellProducts();
    setNotice(earned > 0 ? `Produtos vendidos! Você ganhou ${earned} moedas.` : 'Ainda não há produtos para vender.');
  };

  const cycleClimate = () => {
    setClimate((current) => climateOrder[(climateOrder.indexOf(current) + 1) % climateOrder.length]);
  };

  const handleMissionClaim = () => {
    if (missionProgress < 3 || farm.villageOrderClaimed) return;
    claimVillageOrder();
    setMissionOpen(false);
    setNotice('Pedido da vila entregue! +20 moedas e +5 XP 🎉');
  };

  return (
    <TouchMovementArea onMove={movePlayer}>
      <SafeAreaView style={styles.screen}>
        <StatusBar hidden />
        <FarmWorld
          plots={farm.plots}
          animals={farm.animals}
          clearedNodes={farm.clearedNodes}
          player={player}
          selectedTool={selectedTool}
          now={now}
          minutes={minutes}
          climate={climate}
          onPlotPress={pressPlot}
          onAnimalPress={pressAnimal}
          onResourcePress={pressResource}
          onVillagerPress={(position) => {
            setPlayer(position);
            setMissionOpen(true);
          }}
        />

        <View style={styles.topHud}>
        <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.brandPill}>
          <Text style={styles.brandArrow}>‹</Text>
          <Text style={styles.brandText}>MATH FARM</Text>
        </Pressable>
        <View style={styles.statPill}><Text style={styles.statText}>🕒 {clockLabel}</Text></View>
        <View style={styles.statPill}><Text style={styles.statText}>🪙 {farm.coins}</Text></View>
        <View style={styles.levelStat}>
          <Text style={styles.levelText}>LV {farm.level} · {xpInLevel}/20 XP</Text>
          <View style={styles.xpTrack}><View style={[styles.xpFill, { width: `${(xpInLevel / 20) * 100}%` }]} /></View>
        </View>
        <View style={styles.statPill}><Text style={styles.statText}>⚡ {farm.energy}</Text></View>
        <Pressable accessibilityRole="button" onPress={cycleClimate} style={styles.statPill}>
          <Text style={styles.statText}>{climateIcons[climate]} {climateLabels[climate]}</Text>
        </Pressable>
        <View style={styles.statPill}><Text style={styles.statText}>🍃 {season}</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel={soundOn ? 'Desligar sons' : 'Ligar sons'} onPress={() => setSoundOn((current) => !current)} style={styles.soundPill}>
          <Text>{soundOn ? '♫' : '×'}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={handleSell} style={styles.sellPill}>
          <Text style={styles.sellText}>FEIRA</Text>
        </Pressable>
        </View>

        {notice ? <Text accessibilityLiveRegion="polite" numberOfLines={1} style={styles.notice}>{notice}</Text> : null}
        <View pointerEvents="none" style={styles.movementHint}>
          <Text style={styles.movementHintText}>TOQUE E ARRASTE PARA ANDAR</Text>
        </View>

        <View style={styles.inventoryBar}>
        {tools.map((tool) => {
          const selected = selectedTool === tool.id;
          const count = tool.id === 'seeds'
            ? farm.seeds[selectedCrop]
            : tool.id === 'axe'
              ? farm.wood
              : tool.id === 'pickaxe'
                ? farm.stone
                : tool.id === 'bucket'
                  ? totalProducts
                  : null;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={tool.label}
              key={tool.id}
              onPress={() => setSelectedTool(tool.id)}
              style={[styles.toolSlot, selected && styles.selectedToolSlot]}
            >
              <PixelSprite sprite={tool.id} size={22} />
              {count !== null ? <Text style={styles.toolCount}>{count}</Text> : null}
            </Pressable>
          );
        })}
        </View>

        <View pointerEvents="none" style={styles.dayStamp}>
          <Text style={styles.dayStampText}>DIA {farm.dayCount}</Text>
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
        {activeAnimal ? (
          <AnimalActionPanel
            animalId={activeAnimal}
            animal={farm.animals[activeAnimal]}
            products={farm.products[activeAnimal]}
            onClose={() => setActiveAnimal(null)}
            onFeed={() => beginAnimalAction(activeAnimal, 'feed')}
            onCollect={() => beginAnimalAction(activeAnimal, 'collect')}
          />
        ) : null}
        {missionOpen ? (
          <VillageOrderPanel
            progress={missionProgress}
            claimed={farm.villageOrderClaimed}
            onClose={() => setMissionOpen(false)}
            onClaim={handleMissionClaim}
          />
        ) : null}
        {challenge ? (
          <MathModal
            key={challenge.id}
            level={farm.level}
            operation={challenge.operation}
            title={challenge.title}
            emoji={challenge.emoji}
            sprite={challenge.sprite}
            description={challenge.description}
            onClose={() => setChallenge(null)}
            onCorrect={() => {
              challenge.onCorrect();
              setChallenge(null);
            }}
          />
        ) : null}
      </SafeAreaView>
    </TouchMovementArea>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#77B95F' },
  loadingLabel: { color: '#304A32', fontSize: 14, fontWeight: '900' },
  errorText: { color: '#7E4036', fontSize: 11, marginTop: 6 },
  screen: { flex: 1, backgroundColor: '#78B95F' },
  topHud: { position: 'absolute', top: 5, left: 7, right: 7, height: 38, flexDirection: 'row', alignItems: 'center', gap: 5, zIndex: 6 },
  brandPill: { height: 31, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7, backgroundColor: '#EFD49A', borderWidth: 2, borderColor: '#76553A' },
  brandArrow: { fontSize: 21, lineHeight: 23, color: '#674D37', fontWeight: '900' },
  brandText: { color: '#41563A', fontSize: 8, fontWeight: '900', letterSpacing: 0.6 },
  statPill: { height: 29, paddingHorizontal: 7, backgroundColor: '#F3E4BD', borderColor: '#8D6C46', borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  statText: { color: '#4C5036', fontSize: 8, fontWeight: '900' },
  levelStat: { minWidth: 83, height: 29, justifyContent: 'center', paddingHorizontal: 5, backgroundColor: '#F3E4BD', borderColor: '#8D6C46', borderWidth: 2 },
  levelText: { color: '#4C5036', fontSize: 7, fontWeight: '900' },
  xpTrack: { width: '100%', height: 4, backgroundColor: '#D5C9A9', marginTop: 2 },
  xpFill: { height: '100%', backgroundColor: '#7AAB51' },
  soundPill: { width: 27, height: 29, backgroundColor: '#F3E4BD', borderColor: '#8D6C46', borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  sellPill: { height: 29, paddingHorizontal: 7, backgroundColor: '#D9A54E', borderColor: '#76553A', borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  sellText: { color: '#533F2D', fontSize: 8, fontWeight: '900' },
  notice: { position: 'absolute', top: 51, alignSelf: 'center', maxWidth: '80%', zIndex: 8, color: '#FFF4D6', backgroundColor: '#4C6946', borderColor: '#E4C98C', borderWidth: 2, paddingHorizontal: 9, paddingVertical: 5, fontSize: 9, fontWeight: '900' },
  movementHint: { position: 'absolute', left: 9, bottom: 10, zIndex: 5, backgroundColor: 'rgba(57,75,47,0.68)', paddingHorizontal: 6, paddingVertical: 4 },
  movementHintText: { color: '#F3E4BD', fontSize: 6, fontWeight: '900' },
  inventoryBar: { position: 'absolute', right: 8, bottom: 7, left: 109, height: 50, flexDirection: 'row', gap: 4, zIndex: 6 },
  toolSlot: { flex: 1, minWidth: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E9D7AA', borderColor: '#81603F', borderWidth: 2 },
  selectedToolSlot: { backgroundColor: '#F8E8B4', borderColor: '#FFF0A2', borderWidth: 3, transform: [{ translateY: -3 }] },
  toolCount: { position: 'absolute', right: 2, bottom: 0, color: '#4B422F', fontSize: 7, fontWeight: '900', backgroundColor: '#F3E4BD', paddingHorizontal: 2 },
  dayStamp: { position: 'absolute', left: 112, bottom: 60, zIndex: 5, backgroundColor: '#EFD49A', borderColor: '#76553A', borderWidth: 2, paddingHorizontal: 5, paddingVertical: 2 },
  dayStampText: { color: '#594836', fontSize: 7, fontWeight: '900' },
});
