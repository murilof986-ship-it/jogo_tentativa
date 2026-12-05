import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
<<<<<<< Updated upstream
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { AnimalActionPanel } from '@/components/AnimalActionPanel';
import { FarmWorld, MAP_SIZE, START_POSITION, type ResourceNode, type WorldPosition } from '@/components/FarmWorld';
=======
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AnimalActionPrompt } from '@/components/AnimalActionPrompt';
import { FarmAnimal } from '@/components/FarmAnimal';
import { FarmerSprite, type FarmerActivity } from '@/components/FarmerSprite';
import { FantasyBackdrop, type VisualSeason } from '@/components/FantasyBackdrop';
import { FantasyBuilding } from '@/components/FantasyBuilding';
import { FarmVillager } from '@/components/FarmVillager';
import { FarmServiceModal } from '@/components/FarmServiceModal';
import { FarmPlot } from '@/components/FarmPlot';
>>>>>>> Stashed changes
import { MathModal } from '@/components/MathModal';
import { PixelSprite, type SpriteId, type ToolId } from '@/components/PixelSprite';
import { SeedPickerModal } from '@/components/SeedPickerModal';
<<<<<<< Updated upstream
import { TouchMovementArea } from '@/components/TouchMovementArea';
import { VillageOrderPanel } from '@/components/VillageOrderPanel';
=======
import { VillageZone } from '@/components/VillageZone';
import { WorldMapModal } from '@/components/WorldMapModal';
import { useFarmerMovement } from '@/hooks/useFarmerMovement';
>>>>>>> Stashed changes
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
  activity: FarmerActivity | null;
  onCorrect: () => void;
};

<<<<<<< Updated upstream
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
=======
const FARM_TOOLS = [
  { id: 'seed', label: 'Sementes', emoji: '🌱' },
  { id: 'water', label: 'Regador', emoji: '💧' },
  { id: 'harvest', label: 'Cesto', emoji: '🧺' },
  { id: 'care', label: 'Ração', emoji: '🥬' },
] as const;

type FarmTool = typeof FARM_TOOLS[number]['id'];

const WORLD_SCALE = { x: 8, y: 5 };

function getVisualSeason(month: number): VisualSeason {
  if (month === 11 || month <= 1) return 'summer';
  if (month <= 4) return 'autumn';
  if (month <= 7) return 'winter';
  return 'spring';
}
>>>>>>> Stashed changes

export default function FarmScreen() {
  const {
    worldRef,
    measureWorld,
    panHandlers,
    position,
    camera,
    viewportSize,
    mapSize,
    facing,
    activity,
    isNear,
    toWorldPosition,
    getWorldPosition,
    isNearWorldPosition,
    walkTo,
    playAction,
  } = useFarmerMovement({
    initialPosition: { x: 0.04, y: 0.13 },
    worldScale: WORLD_SCALE,
  });
  const barnPosition = useRef<{ x: number; y: number } | null>(null);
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
<<<<<<< Updated upstream
  const [soundOn, setSoundOn] = useState(true);
  const [climate, setClimate] = useState<'sun' | 'cloudy' | 'rain'>('sun');
  const [minutes, setMinutes] = useState(8 * 60);
  const clockRef = useRef(8 * 60);
=======
  const [selectedTool, setSelectedTool] = useState<FarmTool>('seed');
  const [pendingAnimal, setPendingAnimal] = useState<AnimalId | null>(null);
  const [service, setService] = useState<'market' | 'inventory' | null>(null);
  const [rainy, setRainy] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [worldMapOpen, setWorldMapOpen] = useState(false);
  const [worldMapPosition, setWorldMapPosition] = useState<{ x: number; y: number } | null>(null);
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
    sprite?: SpriteId,
  ) => {
    challengeId.current += 1;
    setChallenge({ id: challengeId.current, operation, title, emoji, sprite, description, onCorrect });
=======
    activity: FarmerActivity | null = null,
  ) => {
    challengeId.current += 1;
    setChallenge({ id: challengeId.current, operation, title, emoji, description, activity, onCorrect });
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
  const clockHour = Math.floor(minutes / 60) % 24;
  const clockMinute = minutes % 60;
  const clockLabel = `${String(clockHour).padStart(2, '0')}:${String(clockMinute).padStart(2, '0')}`;
=======
  const hour = new Date().getHours();
  const isNight = hour >= 19 || hour < 6;
  const visualSeason = getVisualSeason(new Date().getMonth());
  const seasonName = { summer: 'Verão', autumn: 'Outono', winter: 'Inverno', spring: 'Primav.' }[visualSeason];
>>>>>>> Stashed changes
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
          playAction('planting');
          if (selectedPlot !== null) plant(selectedPlot, cropId);
          setNotice(`${crop.name} plantado! +2 XP 🌱`);
          playFarmSound('plant');
          setSelectedPlot(null);
        },
<<<<<<< Updated upstream
        cropId,
=======
        'planting',
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      cropId,
=======
      null,
>>>>>>> Stashed changes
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
          playAction('harvesting');
          harvest(index);
          setNotice(`${crop.name} guardado no celeiro! +5 XP ✨`);
          playFarmSound('harvest');
        },
<<<<<<< Updated upstream
        plot.cropId,
=======
        'harvesting',
>>>>>>> Stashed changes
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
        playAction('watering');
        water(index);
        setNotice(`${crop.name} regado! A plantinha está crescendo mais rápido 💦`);
      },
<<<<<<< Updated upstream
      'wateringCan',
=======
      'watering',
>>>>>>> Stashed changes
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
          playAction('feeding');
          feedAnimal(animalId);
          setNotice(`${animal.name} alimentado e feliz! +2 XP 💚`);
        } else {
          playAction('harvesting');
          collectAnimal(animalId);
          setNotice(`${animal.product} coletado! +3 XP ✨`);
        }
        playFarmSound(animalId);
      },
<<<<<<< Updated upstream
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
=======
      action === 'feed' ? 'feeding' : 'harvesting',
    );
  };

  const approachAnimal = (animalId: AnimalId, pageX: number, pageY: number) => {
    const greet = () => setPendingAnimal(animalId);
    if (!isNear(pageX, pageY, 75)) {
      walkTo(pageX, pageY, greet);
      return;
    }
    greet();
  };

  const chooseAnimalAction = (action: 'feed' | 'collect') => {
    if (!pendingAnimal) return;
    const animalId = pendingAnimal;
    setPendingAnimal(null);
    const requiredTool: FarmTool = action === 'feed' ? 'care' : 'harvest';
    setSelectedTool(requiredTool);
    playAction(action === 'feed' ? 'feeding' : 'harvesting');
    animalAction(animalId, action);
  };

  const handleSell = () => {
    const target = barnPosition.current;
    if (!target) {
      setNotice('O celeiro ainda está carregando. Tente novamente.');
      return;
    }
    if (!isNearWorldPosition(target)) {
      setNotice('Caminhe até o celeiro para vender seus produtos.');
      return;
    }
    showChallenge('addition', 'Vendendo seus produtos', '📦', 'Some os valores da colheita para receber suas moedas!', () => {
      playAction('carrying');
      const earned = sellProducts();
      setNotice(earned > 0 ? `Produtos vendidos! Você ganhou ${earned} moedas 🪙` : 'Ainda não há produtos para vender. Colha a horta ou cuide dos animais!');
    }, 'carrying');
  };

  const interactWithVillage = (name: string, pageX: number, pageY: number) => {
    const arrive = () => {
      if (name === 'mercado') setService('market');
      else setNotice(`Você chegou a ${name}.`);
    };
    if (!isNear(pageX, pageY, 74)) walkTo(pageX, pageY, arrive);
    else arrive();
  };


  const openBarn = (pageX: number, pageY: number) => {
    const arrive = () => setService('inventory');
    if (!isNear(pageX, pageY, 75)) walkTo(pageX, pageY, arrive); else arrive();
  };

  const inspectNature = (label: string, pageX: number, pageY: number) => {
    const inspect = () => setNotice(label === 'lago' ? 'Lago das Libélulas · os peixes saltam entre as vitórias-régias.' : `${label}: as folhas dançam com a brisa.`);
    if (!isNear(pageX, pageY, 70)) walkTo(pageX, pageY, inspect); else inspect();
  };

  const buySeedsAtMarket = (cropId: CropId) => {
    setService(null);
    const crop = CROPS[cropId];
    if (farm.coins < 10) {
      setNotice(`Você precisa de 10 moedas para comprar sementes de ${crop.name.toLowerCase()}.`);
      return;
    }
    showChallenge(crop.operation, `Sementes de ${crop.name.toLowerCase()}`, crop.emoji, 'Resolva para comprar 5 sementes por 10 moedas.', () => {
      buySeeds(cropId);
      setNotice(`Você ganhou 5 sementes de ${crop.name.toLowerCase()}!`);
    });
  };
  const openWorldMap = () => {
    setWorldMapPosition(getWorldPosition());
    setWorldMapOpen(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden />

      <View style={[styles.game, width < 650 && styles.compactGame]}>
        <View style={styles.topBar}>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.brandPill}>
            <Text style={styles.back}>‹ </Text>
            <Text style={styles.brand}>MATH FARM</Text>
          </Pressable>
          {width >= 360 ? <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir mapa do mundo"
            onPress={openWorldMap}
            style={styles.villagePill}
          >
            <Text style={styles.weatherText}>🗺</Text>
          </Pressable> : null}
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
            <Text numberOfLines={1} style={styles.weatherText}>{rainy ? '🌧️ chuva' : `${String(hour).padStart(2, '0')}:00 · ${seasonName}`}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={soundOn ? 'Desligar sons' : 'Ligar sons'} onPress={() => setSoundOn((current) => !current)} style={styles.soundPill}>
            <Text style={styles.weatherText}>{soundOn ? '🔊' : '🔇'}</Text>
          </Pressable>
        </View>

        <View
          ref={worldRef}
          {...panHandlers}
          onLayout={measureWorld}
          style={styles.world}
        >
          {mapSize.x > 0 && mapSize.y > 0 ? (
            <Animated.View
              pointerEvents="box-none"
              style={[
                styles.openMap,
                { width: mapSize.x, height: mapSize.y, transform: camera.getTranslateTransform() },
              ]}
            >
              <FantasyBackdrop hour={hour} isNight={isNight} rainy={rainy} season={visualSeason} />
              <View
                pointerEvents="none"
                style={[
                  styles.worldPath,
                  {
                    left: viewportSize.x * 1.02,
                    top: viewportSize.y * 0.81,
                    width: viewportSize.x * 1.28,
                  },
                ]}
              />
              <View
                pointerEvents="none"
                style={[
                  styles.travelDecor,
                  { left: viewportSize.x * 1.42, top: viewportSize.y * 0.43 },
                ]}
              >
                <Text style={styles.treeLine}>🌳　🌲　🌳</Text>
                <Text style={styles.flowerLine}>🌼　🌷　🍄　🌼</Text>
              </View>
              <View
                style={[
                  styles.farmZone,
                  {
                    left: viewportSize.x * 0.02,
                    top: viewportSize.y * 0.45,
                    width: viewportSize.x * 1.08,
                    height: viewportSize.y * 0.72,
                  },
                ]}
              >
                <View style={styles.fieldSide}>
                  <View style={styles.buildings}>
                    <FantasyBuilding kind="home" label="CASA" isNight={isNight} />
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Abrir celeiro"
                      onPress={(event) => {
                        event.stopPropagation();
                        openBarn(event.nativeEvent.pageX, event.nativeEvent.pageY);
                      }}
                      style={styles.barnTouch}
                    >
                      <FantasyBuilding
                        kind="barn"
                        label="CELEIRO"
                        isNight={isNight}
                        style={{ width: '100%', height: 59 }}
                        onPosition={(x, y, buildingWidth, buildingHeight) => {
                          barnPosition.current = toWorldPosition(x + buildingWidth / 2, y + buildingHeight / 2);
                        }}
                      />
                    </Pressable>
                    <FantasyBuilding kind="garden" label="JARDIM" isNight={isNight} />
                    <FantasyBuilding kind="farm" label="FAZENDA" isNight={isNight} />
                  </View>
                  <View style={styles.field}>
                    <View style={styles.fieldHeading}>
                      <Text style={styles.fieldTitle}>🌾 HORTA</Text>
                      <Text style={styles.fieldCount}>🥕 {totalHarvest} colheitas</Text>
                    </View>
                    <View style={styles.plotGrid}>
                      {farm.plots.map((plot, index) => (
                        <FarmPlot
                          key={index}
                          plot={plot}
                          now={now}
                          onPress={(pageX, pageY) => {
                            const currentPlot = farm.plots[index];
                            const currentCrop = currentPlot ? CROPS[currentPlot.cropId] : null;
                            const elapsed = currentPlot ? now - currentPlot.plantedAt + currentPlot.wateredMs : 0;
                            const requiredTool: FarmTool = !currentPlot
                              ? 'seed'
                              : currentCrop && elapsed >= currentCrop.growMs
                                ? 'harvest'
                                : 'water';
                            setSelectedTool(requiredTool);
                            const interaction: FarmerActivity = !currentPlot
                              ? 'planting'
                              : currentCrop && elapsed >= currentCrop.growMs
                                ? 'harvesting'
                                : 'watering';
                            const interact = () => {
                              playAction(interaction);
                              pressPlot(index);
                            };
                            if (!isNear(pageX, pageY)) walkTo(pageX, pageY, interact);
                            else interact();
                          }}
                        />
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
                    {null}
                  </View>
                </View>
              </View>
              <VillageZone
                isNight={isNight}
                onInteract={interactWithVillage}
                style={{
                  left: viewportSize.x * 2.26,
                  top: viewportSize.y * 0.45,
                  width: viewportSize.x * 1.08,
                  height: viewportSize.y * 0.72,
                }}
              />
              {ANIMAL_IDS.map((animalId, index) => (
                <FarmAnimal
                  key={animalId}
                  animalId={animalId}
                  animal={farm.animals[animalId]}
                  products={farm.products[animalId]}
                  onPress={(pageX, pageY) => approachAnimal(animalId, pageX, pageY)}
                  style={{
                    left: viewportSize.x * [0.72, 0.91, 1.11, 0.79][index],
                    top: viewportSize.y * [0.71, 0.93, 1.11, 1.29][index],
                  }}
                />
              ))}
              <FarmVillager
                name="Lia"
                outfit="#C87462"
                hair="#553C30"
                onPress={(name, pageX, pageY) => {
                  const speak = () => setNotice(`${name}: Lembre de regar suas plantas para ajudá-las a crescer.`);
                  if (!isNear(pageX, pageY, 70)) walkTo(pageX, pageY, speak); else speak();
                }}
                style={{ left: viewportSize.x * 2.55, top: viewportSize.y * 0.95 }}
              />
              <FarmVillager
                name="Seu Bento"
                outfit="#6C8C69"
                hair="#77736A"
                onPress={(name, pageX, pageY) => {
                  const speak = () => setNotice(`${name}: O moinho fica além do bosque. Vamos explorar?`);
                  if (!isNear(pageX, pageY, 70)) walkTo(pageX, pageY, speak); else speak();
                }}
                style={{ left: viewportSize.x * 4.75, top: viewportSize.y * 2.2 }}
              />
              <FarmVillager
                name="Nina"
                outfit="#7598B8"
                hair="#704631"
                onPress={(name, pageX, pageY) => {
                  const speak = () => setNotice(`${name}: Olhe quantas flores cresceram por aqui!`);
                  if (!isNear(pageX, pageY, 70)) walkTo(pageX, pageY, speak); else speak();
                }}
                style={{ left: viewportSize.x * 6.4, top: viewportSize.y * 3.5 }}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Moinho da colina"
                onPress={(event) => {
                  event.stopPropagation();
                  const { pageX, pageY } = event.nativeEvent;
                  const arrive = () => setNotice('Moinho da Colina · em breve: transforme milho em farinha.');
                  if (!isNear(pageX, pageY, 75)) walkTo(pageX, pageY, arrive); else arrive();
                }}
                style={{ position: 'absolute', left: viewportSize.x * 4.3, top: viewportSize.y * 0.82, width: 105, height: 105, alignItems: 'center' }}
              >
                <FantasyBuilding kind="farm" label="MOINHO" isNight={isNight} style={{ width: 98, height: 88 }} />
              </Pressable>
              <View pointerEvents="none" style={[styles.worldPath, { left: viewportSize.x * 1.0, top: viewportSize.y * 1.15, width: viewportSize.x * 5.8, transform: [{ rotate: '-8deg' }] }]} />
              <View pointerEvents="none" style={[styles.rockPatch, { left: viewportSize.x * 5.7, top: viewportSize.y * 2.8 }]}>
                <Text style={styles.rock}>🪨</Text><Text style={styles.rock}>🪨</Text><Text style={styles.rock}>🪨</Text>
              </View>
              {[
                { name: 'Carvalho Antigo', x: 0.01, y: 0.42, w: 84, h: 104 },
                { name: 'Árvore de Amora', x: 0.21, y: 0.36, w: 62, h: 76 },
                { name: 'Salgueiro Manso', x: 0.78, y: 0.39, w: 70, h: 88 },
                { name: 'Pomar das Nuvens', x: 0.91, y: 0.47, w: 84, h: 104 },
              ].map((tree) => (
                <Pressable
                  key={tree.name}
                  accessibilityRole="button"
                  accessibilityLabel={`Examinar ${tree.name}`}
                  onPress={(event) => {
                    event.stopPropagation();
                    inspectNature(tree.name, event.nativeEvent.pageX, event.nativeEvent.pageY);
                  }}
                  style={{ position: 'absolute', left: mapSize.x * tree.x, top: mapSize.y * tree.y, width: tree.w, height: tree.h }}
                />
              ))}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Examinar lago"
                onPress={(event) => {
                  event.stopPropagation();
                  inspectNature('lago', event.nativeEvent.pageX, event.nativeEvent.pageY);
                }}
                style={{ position: 'absolute', left: mapSize.x - 320, top: mapSize.y - 240, width: 230, height: 160 }}
              />
            </Animated.View>
          ) : null}
          <FarmerSprite position={position} direction={facing} activity={activity} />
        </View>

        {pendingAnimal ? (
          <AnimalActionPrompt
            animalName={ANIMALS[pendingAnimal].name}
            onFeed={() => chooseAnimalAction('feed')}
            onCollect={() => chooseAnimalAction('collect')}
            onClose={() => setPendingAnimal(null)}
          />
        ) : null}
        {service ? (
          <FarmServiceModal
            mode={service}
            farm={farm}
            onBuySeeds={buySeedsAtMarket}
            onSell={() => { setService(null); handleSell(); }}
            onClose={() => setService(null)}
          />
        ) : null}

        <View style={styles.bottomBar}>
          <Text numberOfLines={1} style={styles.notice}>
            {notice || (rainy ? 'Chuvinha boa para a horta 🌧️' : 'Toque e deslize para explorar a fazenda e a vila.')}
          </Text>
          <View style={styles.toolBar}>
            {FARM_TOOLS.map((tool) => (
              <Pressable
                key={tool.id}
                accessibilityRole="button"
                accessibilityLabel={tool.label}
                accessibilityState={{ selected: selectedTool === tool.id }}
                onPress={() => {
                  setSelectedTool(tool.id);
                  setNotice(`${tool.label} selecionado.`);
                }}
                style={[styles.toolButton, selectedTool === tool.id && styles.selectedToolButton]}
              >
                <Text style={styles.toolEmoji}>{tool.emoji}</Text>
                <Text style={styles.toolLabel}>{tool.label}</Text>
              </Pressable>
            ))}
          </View>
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
            if (challenge.activity) playAction(challenge.activity);
            challenge.onCorrect();
            playAction('celebrating');
            setChallenge(null);
          }}
        />
      ) : null}
      <WorldMapModal
        visible={worldMapOpen}
        mapSize={mapSize}
        playerPosition={worldMapPosition}
        onClose={() => setWorldMapOpen(false)}
      />
    </SafeAreaView>
>>>>>>> Stashed changes
  );
}

const styles = StyleSheet.create({
<<<<<<< Updated upstream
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
=======
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F4E7' },
  loadingEmoji: { fontSize: 38, marginBottom: 8 },
  loadingText: { color: '#415543', fontSize: 15, fontWeight: '800' },
  errorText: { color: '#A64A3F', fontSize: 12, marginTop: 7 },
  safeArea: { flex: 1, backgroundColor: '#88D07C' },
  game: { flex: 1, paddingHorizontal: 10, paddingVertical: 5 },
  compactGame: { paddingHorizontal: 5 },
  topBar: { height: 43, flexDirection: 'row', alignItems: 'center', gap: 3 },
  brandPill: { minWidth: 78, height: 34, borderRadius: 16, backgroundColor: 'rgba(255,255,247,0.94)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.75)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, shadowColor: '#4B7750', shadowOpacity: 0.16, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  back: { color: '#3E7750', fontSize: 25, fontWeight: '900', lineHeight: 28 },
  brand: { color: '#34784A', fontSize: 11, fontWeight: '900', letterSpacing: 1.1 },
  villagePill: { height: 31, width: 36, borderRadius: 14, backgroundColor: 'rgba(255,243,203,0.92)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, shadowColor: '#805F3B', shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  levelPill: { flex: 1, maxWidth: 150, minWidth: 60, height: 34, borderRadius: 15, backgroundColor: 'rgba(255,255,247,0.84)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.68)', paddingHorizontal: 5, justifyContent: 'center', shadowColor: '#4B7750', shadowOpacity: 0.12, shadowRadius: 7, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  levelText: { color: '#536949', fontSize: 7, fontWeight: '900' },
  xpTrack: { height: 5, borderRadius: 4, backgroundColor: '#E1E9D7', overflow: 'hidden', marginTop: 2 },
  xpFill: { height: '100%', backgroundColor: '#79C56E' },
  xpText: { color: '#879184', fontSize: 6, textAlign: 'right', marginTop: 1 },
  statPill: { height: 31, minWidth: 40, paddingHorizontal: 4, borderRadius: 14, backgroundColor: 'rgba(255,255,244,0.9)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.62)', alignItems: 'center', justifyContent: 'center', shadowColor: '#4B7750', shadowOpacity: 0.12, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  statText: { color: '#516045', fontSize: 10, fontWeight: '900' },
  weatherPill: { height: 31, minWidth: 64, maxWidth: 78, flex: 0.65, borderRadius: 14, backgroundColor: 'rgba(255,243,203,0.92)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, shadowColor: '#805F3B', shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  soundPill: { height: 31, width: 28, borderRadius: 14, backgroundColor: 'rgba(255,243,203,0.92)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center' },
  weatherText: { color: '#71633D', fontSize: 8, fontWeight: '900' },
  world: { flex: 1, position: 'relative', overflow: 'hidden', borderRadius: 18 },
  openMap: { position: 'absolute', top: 0, left: 0 },
  farmZone: { position: 'absolute', flexDirection: 'row', gap: 9, paddingVertical: 3, overflow: 'visible' },
  worldPath: { position: 'absolute', height: 27, borderRadius: 15, backgroundColor: 'rgba(240,202,143,0.72)', borderTopWidth: 2, borderBottomWidth: 2, borderColor: 'rgba(255,246,211,0.78)', shadowColor: '#805F3B', shadowOpacity: 0.12, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  travelDecor: { position: 'absolute', alignItems: 'center', opacity: 0.95 },
  rockPatch: { position: 'absolute', flexDirection: 'row', alignItems: 'flex-end', gap: 5, padding: 8, borderRadius: 18, backgroundColor: 'rgba(113,145,105,0.16)' },
  rock: { fontSize: 22, textShadowColor: 'rgba(44,65,47,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 3 },
  treeLine: { fontSize: 21, textShadowColor: 'rgba(55,93,45,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 3 },
  flowerLine: { marginTop: 16, fontSize: 15 },
  fieldSide: { width: '55%', zIndex: 1, justifyContent: 'space-between' },
  buildings: { height: 61, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  barnTouch: { width: '23%', height: 61, alignItems: 'center', justifyContent: 'center' },
  field: { flex: 1, borderRadius: 20, backgroundColor: 'rgba(126,77,51,0.88)', borderWidth: 3, borderColor: '#E4BD83', padding: 6, marginBottom: 2, shadowColor: '#506644', shadowOpacity: 0.24, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 5 },
  fieldHeading: { height: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 },
  fieldTitle: { color: '#FFF5D9', fontSize: 9, fontWeight: '900' },
  fieldCount: { color: '#F6E9C9', fontSize: 7, fontWeight: '800' },
  plotGrid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'space-between', paddingHorizontal: 2, paddingBottom: 2, borderRadius: 14, backgroundColor: 'rgba(66,106,58,0.16)' },
  animalSide: { flex: 1, zIndex: 1, backgroundColor: 'rgba(156,197,112,0.24)', borderRadius: 20, borderWidth: 2, borderColor: 'rgba(255,248,207,0.66)', paddingHorizontal: 7, paddingBottom: 5, shadowColor: '#436C4A', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 3 },
  animalHeading: { height: 27, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 3 },
  animalHeadingText: { color: '#355C3D', fontSize: 9, fontWeight: '900' },
  animalsProducts: { color: '#FFF5D1', fontSize: 9, fontWeight: '900' },
  animalGrid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'space-between', justifyContent: 'space-between', gap: 5 },
  bottomBar: { height: 41, flexDirection: 'row', alignItems: 'center', gap: 8 },
  notice: { flex: 1, color: '#355840', fontSize: 9, fontWeight: '800', textShadowColor: 'rgba(255,255,255,0.65)', textShadowRadius: 4 },
  toolBar: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  toolButton: { width: 35, height: 32, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.72)', backgroundColor: 'rgba(255,255,247,0.82)', alignItems: 'center', justifyContent: 'center' },
  selectedToolButton: { backgroundColor: '#FFF0B7', borderColor: '#D5A744', shadowColor: '#886B37', shadowOpacity: 0.18, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  toolEmoji: { fontSize: 12, lineHeight: 14 },
  toolLabel: { color: '#526649', fontSize: 5, fontWeight: '900' },
  sellButton: { width: 142 },
  harvestCount: { minWidth: 125, height: 29, borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.62)', backgroundColor: 'rgba(255,254,240,0.78)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5, shadowColor: '#47744B', shadowOpacity: 0.12, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  harvestCountText: { color: '#5D684A', fontSize: 8, fontWeight: '800' },
>>>>>>> Stashed changes
});
