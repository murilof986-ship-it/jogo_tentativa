import { useEffect, useMemo, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { FarmPlot } from '@/components/FarmPlot';
import { PixelSprite } from '@/components/PixelSprite';
import type { AnimalId, AnimalState, FarmPlot as FarmPlotData } from '@/types/farm';
import type { ToolId } from '@/components/PixelSprite';

const TILE = 32;
const COLUMNS = 30;
const ROWS = 18;
const WORLD_WIDTH = COLUMNS * TILE;
const WORLD_HEIGHT = ROWS * TILE;

export type WorldPosition = { x: number; y: number };
export type ResourceNode = { id: string; resource: 'wood' | 'stone'; x: number; y: number };

type AnimalPenBounds = { left: number; top: number; right: number; bottom: number };

const ANIMAL_PENS: Record<AnimalId, AnimalPenBounds> = {
  horse: { left: 740, top: 350, right: 875, bottom: 425 },
  chicken: { left: 515, top: 155, right: 650, bottom: 220 },
  pig: { left: 445, top: 425, right: 590, bottom: 500 },
  cow: { left: 83, top: 424, right: 245, bottom: 500 },
};

const INITIAL_ANIMAL_POSITIONS: Record<AnimalId, WorldPosition> = {
  horse: { x: 810, y: 380 },
  chicken: { x: 555, y: 184 },
  pig: { x: 500, y: 458 },
  cow: { x: 160, y: 456 },
};

const RESOURCE_NODES: ResourceNode[] = [
  { id: 'pine-north', resource: 'wood', x: 32, y: 50 },
  { id: 'oak-north', resource: 'wood', x: 430, y: 42 },
  { id: 'pine-east', resource: 'wood', x: 895, y: 262 },
  { id: 'oak-south', resource: 'wood', x: 340, y: 525 },
  { id: 'stone-west', resource: 'stone', x: 34, y: 351 },
  { id: 'stone-east', resource: 'stone', x: 676, y: 485 },
];

type FarmWorldProps = {
  plots: (FarmPlotData | null)[];
  animals: Record<AnimalId, AnimalState>;
  clearedNodes: string[];
  player: WorldPosition;
  selectedTool: ToolId;
  now: number;
  minutes: number;
  climate: 'sun' | 'cloudy' | 'rain';
  onPlotPress: (index: number, position: WorldPosition) => void;
  onAnimalPress: (animalId: AnimalId, position: WorldPosition) => void;
  onResourcePress: (node: ResourceNode) => void;
  onVillagerPress: (position: WorldPosition) => void;
};

function GrassTile({ index }: { index: number }) {
  const column = index % COLUMNS;
  const row = Math.floor(index / COLUMNS);
  const shade = (column * 13 + row * 7) % 4;
  const colors = ['#76B95F', '#7ABD62', '#73B65D', '#80BF67'];
  const speckX = (column * 11 + row * 3) % 24;
  const speckY = (row * 9 + column * 5) % 24;

  return (
    <View style={[styles.grassTile, { left: column * TILE, top: row * TILE, backgroundColor: colors[shade] }]}>
      <View style={[styles.grassSpeck, { left: speckX, top: speckY, backgroundColor: shade % 2 ? '#91CB70' : '#639F52' }]} />
      {shade === 2 ? <View style={[styles.grassSpeck, { left: (speckX + 13) % 26, top: (speckY + 9) % 26, backgroundColor: '#8AC76C' }]} /> : null}
    </View>
  );
}

function Fence({ left, top, width, height }: { left: number; top: number; width: number; height: number }) {
  const postCount = Math.floor(width / 20);
  return (
    <View pointerEvents="none" style={[styles.fence, { left, top, width, height }]}>
      <View style={[styles.fenceRail, styles.fenceTop]} />
      <View style={[styles.fenceRail, styles.fenceBottom]} />
      <View style={[styles.fenceRail, styles.fenceLeft]} />
      <View style={[styles.fenceRail, styles.fenceRight]} />
      {Array.from({ length: postCount - 1 }, (_, index) => (
        <View key={index} style={[styles.fencePost, { left: (index + 1) * 20 }]} />
      ))}
    </View>
  );
}

function PixelBuilding({
  left,
  top,
  label,
  roof,
  wall,
}: {
  left: number;
  top: number;
  label: string;
  roof: string;
  wall: string;
}) {
  return (
    <View pointerEvents="none" style={[styles.building, { left, top }]}>
      <View style={[styles.roofTop, { backgroundColor: roof }]} />
      <View style={[styles.roofBottom, { backgroundColor: roof }]} />
      <View style={[styles.buildingWall, { backgroundColor: wall }]}>
        <View style={styles.window} />
        <View style={styles.door} />
        <View style={styles.window} />
      </View>
      <View style={styles.buildingShadow} />
      <Text style={styles.buildingLabel}>{label}</Text>
    </View>
  );
}

function PixelAnimal({
  animalId,
  animal,
  position,
  isNight,
  onPress,
}: {
  animalId: AnimalId;
  animal: AnimalState;
  position: WorldPosition;
  isNight: boolean;
  onPress: () => void;
}) {
  const [step] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const motion = Animated.loop(
      Animated.sequence([
        Animated.timing(step, { toValue: 1, duration: 540, useNativeDriver: true }),
        Animated.timing(step, { toValue: 0, duration: 540, useNativeDriver: true }),
      ]),
    );
    motion.start();
    return () => motion.stop();
  }, [step]);

  const spriteSize = animalId === 'horse' || animalId === 'cow' ? 36 : 32;
  const bounce = step.interpolate({ inputRange: [0, 1], outputRange: [0, animalId === 'horse' ? -2 : -1] });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${animalId}, toque para interagir`}
      onPress={onPress}
      style={[styles.animalSprite, { left: position.x - 22, top: position.y - 27 }]}
    >
      <Animated.View style={{ transform: [{ translateY: bounce }] }}>
        <PixelSprite sprite={animalId} size={spriteSize} />
      </Animated.View>
      {animal.hunger >= 70 ? (
        <View style={styles.hungerBubble}><PixelSprite sprite="carrot" size={12} /></View>
      ) : null}
      {isNight && animalId === 'chicken' ? <Text style={styles.sleepBubble}>Zz</Text> : null}
      <View style={styles.animalShadow} />
    </Pressable>
  );
}

function PixelCharacter({ position, selectedTool }: { position: WorldPosition; selectedTool: ToolId }) {
  const [step] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const motion = Animated.loop(
      Animated.sequence([
        Animated.timing(step, { toValue: 1, duration: 390, useNativeDriver: true }),
        Animated.timing(step, { toValue: 0, duration: 390, useNativeDriver: true }),
      ]),
    );
    motion.start();
    return () => motion.stop();
  }, [step]);
  const bounce = step.interpolate({ inputRange: [0, 1], outputRange: [0, -1.5] });

  return (
    <View pointerEvents="none" style={[styles.playerSprite, { left: position.x - 16, top: position.y - 25 }]}>
      <Animated.View style={{ transform: [{ translateY: bounce }] }}>
        <PixelSprite sprite="player" size={32} />
      </Animated.View>
      <View style={styles.heldTool}><PixelSprite sprite={selectedTool} size={12} /></View>
      <View style={styles.playerShadow} />
    </View>
  );
}

function FenceArea({ left, top, width, height, name }: { left: number; top: number; width: number; height: number; name: string }) {
  return (
    <View pointerEvents="none">
      <Fence left={left} top={top} width={width} height={height} />
      <Text style={[styles.penLabel, { left: left + 4, top: top + 3 }]}>{name}</Text>
    </View>
  );
}

export function FarmWorld({
  plots,
  animals,
  clearedNodes,
  player,
  selectedTool,
  now,
  minutes,
  climate,
  onPlotPress,
  onAnimalPress,
  onResourcePress,
  onVillagerPress,
}: FarmWorldProps) {
  const { width, height } = useWindowDimensions();
  const [cameraX] = useState(() => new Animated.Value(0));
  const [cameraY] = useState(() => new Animated.Value(0));
  const [animalPositions, setAnimalPositions] = useState(INITIAL_ANIMAL_POSITIONS);
  const hour = Math.floor(minutes / 60) % 24;
  const isNight = hour >= 20 || hour < 6;

  const grass = useMemo(
    () => Array.from({ length: COLUMNS * ROWS }, (_, index) => <GrassTile key={index} index={index} />),
    [],
  );

  useEffect(() => {
    const horizontalLimit = Math.max(0, WORLD_WIDTH - width);
    const verticalLimit = Math.max(0, WORLD_HEIGHT - height);
    const x = Math.max(0, Math.min(horizontalLimit, player.x - width / 2));
    const y = Math.max(0, Math.min(verticalLimit, player.y - height / 2));
    Animated.parallel([
      Animated.timing(cameraX, { toValue: -x, duration: 180, useNativeDriver: true }),
      Animated.timing(cameraY, { toValue: -y, duration: 180, useNativeDriver: true }),
    ]).start();
  }, [cameraX, cameraY, height, player.x, player.y, width]);

  useEffect(() => {
    const timer = setInterval(() => {
      const steps: Record<AnimalId, WorldPosition> = {
        horse: { x: Math.round(Math.random() * 2 - 1) * (Math.random() > 0.8 ? 24 : 12), y: Math.round(Math.random() * 2 - 1) * 10 },
        chicken: { x: Math.round(Math.random() * 2 - 1) * 12, y: Math.round(Math.random() * 2 - 1) * 8 },
        pig: { x: Math.round(Math.random() * 2 - 1) * 12, y: Math.round(Math.random() * 2 - 1) * 8 },
        cow: { x: Math.round(Math.random() * 2 - 1) * 8, y: Math.round(Math.random() * 2 - 1) * 5 },
      };
      setAnimalPositions((current) => {
        const next = { ...current };
        for (const id of Object.keys(ANIMAL_PENS) as AnimalId[]) {
          if (isNight && id === 'chicken') continue;
          const pen = ANIMAL_PENS[id];
          next[id] = {
            x: Math.max(pen.left + 18, Math.min(pen.right - 12, current[id].x + steps[id].x)),
            y: Math.max(pen.top + 20, Math.min(pen.bottom - 12, current[id].y + steps[id].y)),
          };
        }
        return next;
      });
    }, 1700);
    return () => clearInterval(timer);
  }, [isNight]);

  const translate = [{ translateX: cameraX }, { translateY: cameraY }];

  return (
    <View style={styles.viewport}>
      <Animated.View style={[styles.world, { transform: translate }]}>
        {grass}

        <View pointerEvents="none" style={styles.mainPath} />
        <View pointerEvents="none" style={styles.sidePath} />
        <View pointerEvents="none" style={styles.pond}>
          <View style={styles.pondShimmer} />
          <View style={styles.pondShimmerSecond} />
          <Text style={styles.pondReeds}>♧　♧</Text>
        </View>
        <View pointerEvents="none" style={styles.bridge}>
          <View style={styles.bridgeRail} />
          <View style={styles.bridgeDeck} />
          <View style={styles.bridgeRailBottom} />
        </View>

        <PixelBuilding left={52} top={57} label="CASA" roof="#C66A50" wall="#E7C78F" />
        <PixelBuilding left={232} top={58} label="CELEIRO" roof="#B85E4D" wall="#DDAA71" />
        <PixelBuilding left={521} top={72} label="GALINHEIRO" roof="#CA8B49" wall="#EBD09B" />
        <PixelBuilding left={742} top={237} label="ESTÁBULO" roof="#7A5942" wall="#B9875B" />
        <PixelBuilding left={430} top={365} label="CHIQUEIRO" roof="#AB684F" wall="#C89D72" />
        <PixelBuilding left={68} top={363} label="CURRAL" roof="#81724B" wall="#D9C793" />

        <View pointerEvents="none" style={styles.fieldBorder}>
          <Text style={styles.fieldSign}>HORTA · 5 × 5</Text>
          <View style={styles.fieldDirt} />
        </View>
        {plots.map((plot, index) => (
          <FarmPlot
            key={index}
            plot={plot}
            now={now}
            left={119 + (index % 5) * 33}
            top={267 + Math.floor(index / 5) * 34}
            onPress={() => onPlotPress(index, { x: 170 + (index % 5) * 33, y: 290 + Math.floor(index / 5) * 34 })}
          />
        ))}

        <FenceArea left={510} top={148} width={154} height={82} name="OVOS" />
        <FenceArea left={71} top={416} width={188} height={99} name="PASTO" />
        <FenceArea left={419} top={414} width={196} height={102} name="PASSEIO" />
        <FenceArea left={729} top={341} width={171} height={97} name="PICadeiro" />

        <View pointerEvents="none" style={styles.flowerPatch}>
          {Array.from({ length: 19 }, (_, index) => (
            <View key={index} style={{ position: 'absolute', left: (index * 37) % 180, top: (index * 23) % 72 }}>
              <PixelSprite sprite="flower" size={13} />
            </View>
          ))}
        </View>
        {RESOURCE_NODES.map((node) => (
          clearedNodes.includes(node.id) ? null : (
            <Pressable
              key={node.id}
              accessibilityRole="button"
              accessibilityLabel={node.resource === 'wood' ? 'Árvore para cortar' : 'Pedra para quebrar'}
              onPress={() => onResourcePress(node)}
              style={[styles.resourceSprite, { left: node.x, top: node.y }]}
            >
              <PixelSprite sprite={node.resource === 'wood' ? 'tree' : 'rock'} size={34} />
            </Pressable>
          )
        ))}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Moradora com pedido da vila"
          onPress={() => onVillagerPress({ x: 383, y: 237 })}
          style={styles.villager}
        >
          <PixelSprite sprite="npc" size={30} />
          <Text style={styles.npcMarker}>!</Text>
        </Pressable>

        {(Object.keys(ANIMAL_PENS) as AnimalId[]).map((animalId) => (
          <PixelAnimal
            key={animalId}
            animalId={animalId}
            animal={animals[animalId]}
            position={animalPositions[animalId]}
            isNight={isNight}
            onPress={() => onAnimalPress(animalId, animalPositions[animalId])}
          />
        ))}

        <PixelCharacter position={player} selectedTool={selectedTool} />

        {climate === 'rain' ? (
          <View pointerEvents="none" style={styles.rain}>
            <Text style={styles.rainLine}>⋰　⋰　⋰　⋰　⋰　⋰　⋰　⋰　⋰　⋰</Text>
            <Text style={styles.rainLine}>　⋰　⋰　⋰　⋰　⋰　⋰　⋰　⋰　⋰</Text>
          </View>
        ) : null}
        {climate === 'cloudy' ? <Text pointerEvents="none" style={styles.cloud}>☁</Text> : null}
        <View pointerEvents="none" style={[styles.lightTint, isNight ? styles.nightTint : minutes >= 17 * 60 ? styles.sunsetTint : styles.dayTint]} />
      </Animated.View>
    </View>
  );
}

export const MAP_SIZE = { width: WORLD_WIDTH, height: WORLD_HEIGHT };
export const START_POSITION = { x: 304, y: 296 };

const styles = StyleSheet.create({
  viewport: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden', backgroundColor: '#78B95F' },
  world: { position: 'absolute', width: WORLD_WIDTH, height: WORLD_HEIGHT, overflow: 'hidden' },
  grassTile: { position: 'absolute', width: TILE, height: TILE },
  grassSpeck: { position: 'absolute', width: 3, height: 3, opacity: 0.55 },
  mainPath: { position: 'absolute', left: 0, top: 241, width: WORLD_WIDTH, height: 31, backgroundColor: '#C9A06A', borderTopWidth: 3, borderBottomWidth: 3, borderColor: '#A88054' },
  sidePath: { position: 'absolute', left: 343, top: 260, width: 30, height: 280, backgroundColor: '#C9A06A', borderLeftWidth: 3, borderRightWidth: 3, borderColor: '#A88054' },
  pond: { position: 'absolute', left: 733, top: 22, width: 207, height: 145, backgroundColor: '#5798B1', borderWidth: 6, borderColor: '#638F52', overflow: 'hidden' },
  pondShimmer: { position: 'absolute', left: 16, top: 27, width: 68, height: 6, backgroundColor: '#85C0C7' },
  pondShimmerSecond: { position: 'absolute', right: 14, top: 81, width: 50, height: 5, backgroundColor: '#7AB5C1' },
  pondReeds: { position: 'absolute', bottom: 2, right: 5, color: '#50864F', fontSize: 15 },
  bridge: { position: 'absolute', left: 710, top: 143, width: 48, height: 31, alignItems: 'center', justifyContent: 'center' },
  bridgeRail: { width: 48, height: 4, backgroundColor: '#845D3E', position: 'absolute', top: 0 },
  bridgeRailBottom: { width: 48, height: 4, backgroundColor: '#845D3E', position: 'absolute', bottom: 0 },
  bridgeDeck: { width: 44, height: 24, backgroundColor: '#C9935D', borderLeftWidth: 3, borderRightWidth: 3, borderColor: '#845D3E' },
  building: { position: 'absolute', width: 106, height: 78, alignItems: 'center' },
  roofTop: { position: 'absolute', top: 0, left: 14, width: 78, height: 10, borderWidth: 2, borderColor: '#714837' },
  roofBottom: { position: 'absolute', top: 9, left: 6, width: 94, height: 12, borderWidth: 2, borderColor: '#714837' },
  buildingWall: { position: 'absolute', top: 19, left: 13, width: 80, height: 44, borderWidth: 3, borderColor: '#79513B', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  window: { width: 13, height: 12, backgroundColor: '#93C6C1', borderWidth: 2, borderColor: '#71513D' },
  door: { width: 19, height: 28, backgroundColor: '#805638', borderWidth: 2, borderColor: '#5D4130', alignSelf: 'flex-end' },
  buildingShadow: { position: 'absolute', top: 64, left: 17, width: 72, height: 5, backgroundColor: 'rgba(58,74,45,0.28)' },
  buildingLabel: { position: 'absolute', top: 67, color: '#FAF1D2', backgroundColor: '#557247', paddingHorizontal: 5, fontSize: 6, fontWeight: '900' },
  fieldBorder: { position: 'absolute', left: 111, top: 256, width: 182, height: 187, backgroundColor: '#6E4B34', borderWidth: 4, borderColor: '#936744' },
  fieldDirt: { position: 'absolute', left: 4, top: 9, right: 4, bottom: 3, backgroundColor: '#8F6544' },
  fieldSign: { color: '#F6E5BC', backgroundColor: '#78613D', textAlign: 'center', fontSize: 7, fontWeight: '900', paddingVertical: 2 },
  fence: { position: 'absolute' },
  fenceRail: { position: 'absolute', backgroundColor: '#9B7249', borderColor: '#76553A', borderWidth: 1 },
  fenceTop: { left: 0, right: 0, top: 0, height: 4 },
  fenceBottom: { left: 0, right: 0, bottom: 0, height: 4 },
  fenceLeft: { left: 0, top: 0, bottom: 0, width: 4 },
  fenceRight: { right: 0, top: 0, bottom: 0, width: 4 },
  fencePost: { position: 'absolute', top: -3, width: 4, height: 10, backgroundColor: '#B28859' },
  penLabel: { position: 'absolute', color: '#FFF0D0', backgroundColor: '#6F8051', fontSize: 6, fontWeight: '900', paddingHorizontal: 3, zIndex: 2 },
  animalSprite: { position: 'absolute', width: 46, height: 50, zIndex: 5, alignItems: 'center', justifyContent: 'center' },
  animalShadow: { position: 'absolute', zIndex: -1, bottom: 3, width: 26, height: 5, backgroundColor: 'rgba(43,62,43,0.22)' },
  hungerBubble: { position: 'absolute', right: 1, top: 0, backgroundColor: '#FFF2C9', borderWidth: 1, borderColor: '#9F8154', padding: 1 },
  sleepBubble: { position: 'absolute', right: -2, top: -4, color: '#FDF0C6', fontSize: 8, fontWeight: '900' },
  playerSprite: { position: 'absolute', width: 38, height: 48, alignItems: 'center', zIndex: 10 },
  heldTool: { position: 'absolute', right: -3, top: 15, zIndex: 2 },
  playerShadow: { position: 'absolute', bottom: 2, width: 23, height: 5, backgroundColor: 'rgba(43,62,43,0.28)', zIndex: -1 },
  flowerPatch: { position: 'absolute', left: 690, top: 220, width: 190, height: 74 },
  resourceSprite: { position: 'absolute', zIndex: 4, width: 42, height: 44, alignItems: 'center', justifyContent: 'center' },
  villager: { position: 'absolute', left: 367, top: 218, width: 36, height: 40, alignItems: 'center', zIndex: 8 },
  npcMarker: { position: 'absolute', right: -1, top: -4, backgroundColor: '#E8C654', color: '#5A4735', paddingHorizontal: 3, fontSize: 9, fontWeight: '900' },
  rain: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 30, justifyContent: 'space-around' },
  rainLine: { color: 'rgba(190,229,247,0.65)', fontSize: 20 },
  cloud: { position: 'absolute', top: 7, left: 615, color: '#EDF2EA', fontSize: 34, zIndex: 12 },
  lightTint: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 40 },
  dayTint: { backgroundColor: 'rgba(255,244,197,0.02)' },
  sunsetTint: { backgroundColor: 'rgba(222,115,74,0.17)' },
  nightTint: { backgroundColor: 'rgba(25,41,75,0.42)' },
});
