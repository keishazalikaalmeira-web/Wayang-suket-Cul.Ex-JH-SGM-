export type CrownStyle =
  | 'supit-urang'
  | 'topong'
  | 'mahkota'
  | 'semar-bun'
  | 'srikandi-crest';

export type TorsoStyle = 'warrior-broad' | 'noble-slim' | 'sage-round' | 'diamond-lattice';

export type ArmStyle = 'graceful-curve' | 'warrior-stance' | 'bow-ready' | 'sage-gesture';

export type RobeStyle = 'warrior-stride' | 'flowing-sarong' | 'ceremonial-base';

export type GrassToneId = 'meadow-sage' | 'sun-gold' | 'vintage-amber' | 'smoked-bronze';

export type StageLightingMode = 'daylight' | 'blencong';

export interface PuppetConfig {
  id: string;
  name: string;
  archetype: string;
  moralNote: string;
  crown: CrownStyle;
  torso: TorsoStyle;
  arms: ArmStyle;
  robe: RobeStyle;
  grassTone: GrassToneId;
  weaveDensity: number; // 1 to 5
  leftArmAngle: number; // -65 to 45
  rightArmAngle: number; // -45 to 65
  headTilt: number; // -18 to 18
  createdAt?: string;
}

export interface GrassTonePalette {
  id: GrassToneId;
  label: string;
  curingNote: string;
  base: string;
  highlight: string;
  stroke: string;
  weaveLine: string;
  bamboo: string;
}

export const GRASS_TONES: Record<GrassToneId, GrassTonePalette> = {
  'meadow-sage': {
    id: 'meadow-sage',
    label: 'Fresh Sage',
    curingNote: '2-day shade cure',
    base: '#7F915B',
    highlight: '#A2B37B',
    stroke: '#3F4E29',
    weaveLine: '#4E5E33',
    bamboo: '#926A3D',
  },
  'sun-gold': {
    id: 'sun-gold',
    label: 'Sun-Cured Gold',
    curingNote: '7-day sun cure',
    base: '#C89D48',
    highlight: '#E1BE72',
    stroke: '#6E4B16',
    weaveLine: '#8B6220',
    bamboo: '#8C5E32',
  },
  'vintage-amber': {
    id: 'vintage-amber',
    label: 'Vintage Amber',
    curingNote: '14-day aged straw',
    base: '#AE6F32',
    highlight: '#CD9052',
    stroke: '#5C3411',
    weaveLine: '#744419',
    bamboo: '#734A26',
  },
  'smoked-bronze': {
    id: 'smoked-bronze',
    label: 'Smoked Bronze',
    curingNote: 'Hearth-cured reed',
    base: '#7B5434',
    highlight: '#9D714B',
    stroke: '#3C2514',
    weaveLine: '#4F321B',
    bamboo: '#573920',
  },
};

export interface ArchetypePreset {
  id: string;
  label: string;
  tagline: string;
  config: Omit<PuppetConfig, 'id' | 'createdAt'>;
}

export const ARCHETYPE_PRESETS: ArchetypePreset[] = [
  {
    id: 'bima',
    label: 'Bima (Werkudara)',
    tagline: 'Steadfast & fearless warrior',
    config: {
      name: 'Bima Suket',
      archetype: 'Bima (Werkudara)',
      moralNote: 'Courage anchored in honesty and unwavering loyalty.',
      crown: 'supit-urang',
      torso: 'warrior-broad',
      arms: 'warrior-stance',
      robe: 'warrior-stride',
      grassTone: 'sun-gold',
      weaveDensity: 4,
      leftArmAngle: -15,
      rightArmAngle: 22,
      headTilt: 0,
    },
  },
  {
    id: 'arjuna',
    label: 'Arjuna',
    tagline: 'Refined archer of focus',
    config: {
      name: 'Arjuna Mendong',
      archetype: 'Arjuna',
      moralNote: 'Calm focus overcomes chaos without arrogance.',
      crown: 'topong',
      torso: 'noble-slim',
      arms: 'bow-ready',
      robe: 'flowing-sarong',
      grassTone: 'meadow-sage',
      weaveDensity: 5,
      leftArmAngle: -28,
      rightArmAngle: 15,
      headTilt: -6,
    },
  },
  {
    id: 'gatotkaca',
    label: 'Gatotkaca',
    tagline: 'Guardian of the skies',
    config: {
      name: 'Gatotkaca Merapi',
      archetype: 'Gatotkaca',
      moralNote: 'Strength dedicated to protecting the community.',
      crown: 'mahkota',
      torso: 'diamond-lattice',
      arms: 'warrior-stance',
      robe: 'warrior-stride',
      grassTone: 'vintage-amber',
      weaveDensity: 4,
      leftArmAngle: -38,
      rightArmAngle: 38,
      headTilt: 4,
    },
  },
  {
    id: 'semar',
    label: 'Semar',
    tagline: 'Humble sage of the people',
    config: {
      name: 'Semar Pentingsari',
      archetype: 'Semar',
      moralNote: 'True wisdom lives humbly among ordinary folk.',
      crown: 'semar-bun',
      torso: 'sage-round',
      arms: 'sage-gesture',
      robe: 'ceremonial-base',
      grassTone: 'smoked-bronze',
      weaveDensity: 3,
      leftArmAngle: 10,
      rightArmAngle: 28,
      headTilt: 5,
    },
  },
  {
    id: 'srikandi',
    label: 'Srikandi',
    tagline: 'Resolute & graceful heroine',
    config: {
      name: 'Srikandi Nusantara',
      archetype: 'Srikandi',
      moralNote: 'Grace and determination walk side by side.',
      crown: 'srikandi-crest',
      torso: 'noble-slim',
      arms: 'graceful-curve',
      robe: 'flowing-sarong',
      grassTone: 'sun-gold',
      weaveDensity: 5,
      leftArmAngle: -22,
      rightArmAngle: 30,
      headTilt: -4,
    },
  },
];
