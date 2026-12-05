import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { AnimalId, CropId } from '@/types/farm';

export type ToolId = 'seeds' | 'hoe' | 'wateringCan' | 'axe' | 'pickaxe' | 'bucket';
export type SpriteId = AnimalId | CropId | ToolId | 'player' | 'seed' | 'sprout' | 'tree' | 'flower' | 'rock' | 'butterfly' | 'npc';

type SpriteArt = { rows: string[]; colors: Record<string, string> };

const spriteArt: Record<SpriteId, SpriteArt> = {
  player: {
    rows: ['..KKKK..', '.KHHHHK.', '..SSSS..', '..SSSS..', '.TTTTTT.', '.TBBTT.', '.LL..LL.', '.LL..LL.'],
    colors: { K: '#49393B', H: '#F1C486', S: '#E8B07B', T: '#4377A6', B: '#4B9D73', L: '#60443B' },
  },
  seed: {
    rows: ['........', '........', '........', '...BB...', '..BBBB..', '..BWWB..', '...BB...', '........'],
    colors: { B: '#805A39', W: '#B98956' },
  },
  sprout: {
    rows: ['........', '...GG...', '..GGGG..', '....GG..', '...GG...', '..GG....', '..BB....', '.BBBBBB.'],
    colors: { G: '#72B95C', B: '#785338' },
  },
  chicken: {
    rows: ['........', '...WW...', '..WWWW..', '..WYW...', '..WWWW..', '...WWR..', '..YY....', '..Y..Y..'],
    colors: { W: '#FFF3D2', Y: '#E9B642', R: '#D56B57' },
  },
  cow: {
    rows: ['...KK...', '..KWWK..', '.WwWWwW.', '.WWWWWW.', '.WKKKKW.', '..W..W..', '..W..W..', '.KK..KK.'],
    colors: { K: '#51504B', W: '#F1EBDD', w: '#AAA397' },
  },
  pig: {
    rows: ['........', '..PPPP..', '.PPPPPP.', '.PpPPpP.', '.PPPPPP.', '..PNNP..', '..P..P..', '.PP..PP.'],
    colors: { P: '#E99591', p: '#F7C1AF', N: '#C96869' },
  },
  horse: {
    rows: ['...DD...', '..DDDD..', '.DDHHDD.', '.DHHHHD.', '.DDDDDD.', '..D..DD.', '..D..D..', '.DD..DD.'],
    colors: { D: '#7D533D', H: '#E8BB84' },
  },
  corn: {
    rows: ['...GG...', '..GGGG..', '..GYYG..', '.GGYYGG.', '..GYYG..', '...GG...', '..GGGG..', '.GG..GG.'],
    colors: { G: '#548A48', Y: '#EAC653' },
  },
  tomato: {
    rows: ['...GG...', '..GGGG..', '.G.RRGG.', '.GRRRRG.', '.GRRRRG.', '..GRRG..', '...GG...', '..G..G..'],
    colors: { G: '#43804A', R: '#D8574F' },
  },
  carrot: {
    rows: ['..GGGG..', '.GGGGGG.', '..OOOO..', '...OOO..', '....OO..', '.....O..', '........', '........'],
    colors: { G: '#4C904F', O: '#E8893D' },
  },
  strawberry: {
    rows: ['..GGGG..', '.GGGGGG.', '.G.RRRG.', '..RRRR..', '..RrRr..', '...RR...', '........', '........'],
    colors: { G: '#478A4D', R: '#D95058', r: '#F4D274' },
  },
  seeds: {
    rows: ['........', '...TT...', '..TBBT..', '.TBBBBT.', '.TBBBBT.', '..TBBT..', '...TT...', '........'],
    colors: { T: '#7B5B3E', B: '#E5C372' },
  },
  hoe: {
    rows: ['......HH', '.....HGG', '....H.GG', '...H..GG', '..H...GG', '.H....GG', 'H.....GG', '......GG'],
    colors: { H: '#9B6842', G: '#AAB5B5' },
  },
  wateringCan: {
    rows: ['..BBBB..', '.BBBBBB.', '.BWWWWB.', '.BBBBBBH', '..BBBBHH', '...BB...', '..CC....', '........'],
    colors: { B: '#548AB0', W: '#9DC9D8', H: '#7A5738', C: '#77C8D1' },
  },
  axe: {
    rows: ['...AAA..', '..AAAAA.', '...HH...', '...HH...', '...HH...', '...HH...', '...HH...', '...HH...'],
    colors: { A: '#B9C1BA', H: '#79543D' },
  },
  pickaxe: {
    rows: ['.GGGGGG.', 'G......G', '...HH...', '...HH...', '...HH...', '...HH...', '...HH...', '...HH...'],
    colors: { G: '#AAB8B9', H: '#79543D' },
  },
  bucket: {
    rows: ['.HH..HH.', '.HWWWH..', '.HWWWH..', '.HWWWH..', '.HWWWH..', '..HHHH..', '........', '........'],
    colors: { H: '#87623E', W: '#9BC8D6' },
  },
  tree: {
    rows: ['...GG...', '..GGGG..', '.GGGGGG.', 'GGGgGGGG', '.GGGGGG.', '..GGGG..', '...BB...', '...BB...'],
    colors: { G: '#3D7E4B', g: '#67A75C', B: '#76513A' },
  },
  flower: {
    rows: ['...YY...', '..YYYY..', '.YYWWYY.', '..YYYY..', '...YY...', '...GG...', '..GGGG..', '...GG...'],
    colors: { Y: '#E7B64F', W: '#FFF0C8', G: '#4F904F' },
  },
  rock: {
    rows: ['........', '...GG...', '..GGGG..', '.GWWWWG.', '.GWWWWG.', '..GGGG..', '...GG...', '........'],
    colors: { G: '#777D78', W: '#A7ADA4' },
  },
  butterfly: {
    rows: ['........', '.PP..PP.', 'PPPPPPPP', '.PPCCPP.', '..PCCP..', '...CC...', '........', '........'],
    colors: { P: '#DC7AA3', C: '#514569' },
  },
  npc: {
    rows: ['...KK...', '..KHHK..', '..HHHH..', '..RRRR..', '.RRRRRR.', '.R..RR..', '..LL.LL.', '..LL.LL.'],
    colors: { K: '#49393B', H: '#EBC28E', R: '#B86F68', L: '#58473E' },
  },
};

function PixelSpriteComponent({ sprite, size = 32 }: { sprite: SpriteId; size?: number }) {
  const art = spriteArt[sprite];
  const pixelSize = size / 8;

  return (
    <View pointerEvents="none" style={[styles.sprite, { width: size, height: size }]}>
      {art.rows.flatMap((row, y) => [...row].map((pixel, x) => (
        pixel === '.' || pixel === ' '
          ? null
          : (
              <View
                key={`${x}-${y}`}
                style={{
                  position: 'absolute',
                  left: x * pixelSize,
                  top: y * pixelSize,
                  width: pixelSize,
                  height: pixelSize,
                  backgroundColor: art.colors[pixel] ?? '#FFFFFF',
                }}
              />
            )
      )))}
    </View>
  );
}

export const PixelSprite = memo(PixelSpriteComponent);

const styles = StyleSheet.create({
  sprite: { position: 'relative' },
});
