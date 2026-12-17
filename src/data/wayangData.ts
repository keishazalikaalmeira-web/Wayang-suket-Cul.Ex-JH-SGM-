export interface HistoricalEra {
  id: string;
  period: string;
  title: string;
  location: string;
  summary: string;
  keyFigures: string;
  culturalShift: string;
}

export interface AnatomyHotspot {
  id: string;
  label: string;
  javaneseTerm: string;
  x: number;
  y: number;
  technique: string;
  meaning: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FieldNoteTab {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export const IMAGES = {
  heroWayang: '/src/assets/images/hero_wayang_suket_1797504296707.jpg',
  mendongHarvest: '/src/assets/images/mendong_grass_harvest_1797504298313.jpg',
  artisanHands: '/src/assets/images/artisan_weaving_hands_1797504298587.jpg',
  pentingsariPavilion: '/src/assets/images/pentingsari_village_pavilion_1797504298399.jpg',
} as const;

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'agrarian-roots',
    period: 'Early 1900s – 1980s',
    title: 'Agrarian Folk Craft & Childhood Toys',
    location: 'Rural Central Java',
    summary:
      'Long before entering museum collections or formal theaters, Wayang Suket began as spontaneous grass-woven figures made by farmers, cattle herders, and village elders while resting near rice paddies. Because carved buffalo-hide Wayang Kulit was costly and reserved for royal courts or major ceremonies, communities wove wild river grass so children and neighbors could reenact Mahabharata and Ramayana tales anywhere.',
    keyFigures: 'Village elders, rice farmers, and local folk storytellers',
    culturalShift: 'Transformed humble field grass into an accessible storytelling medium.',
  },
  {
    id: 'mbah-gepuk',
    period: '1990s',
    title: 'The Purbalingga Revival & Mbah Gepuk',
    location: 'Purbalingga, Central Java',
    summary:
      'Kasman, warmly remembered as Mbah Gepuk (1922–2005), elevated Wayang Suket into an acclaimed folk art form in Purbalingga. Using slender wetland sedge grass, he developed tight interlocking knots capable of capturing detailed crowns, expressive noses, and articulated joints—earning recognition as an authentic Intangible Cultural Heritage craft of Indonesia.',
    keyFigures: 'Mbah Gepuk (Kasman) & Purbalingga village artisans',
    culturalShift: 'Standardized durable weaving knots and recognizable character silhouettes.',
  },
  {
    id: 'slamet-gundono',
    period: '1998 – 2014',
    title: 'Ki Slamet Gundono & Contemporary Performance',
    location: 'Surakarta (Solo), Central Java',
    summary:
      'Avant-garde dalang (puppeteer) Ki Slamet Gundono brought Wayang Suket onto national and international stages. Blending grass puppets with humor, contemporary social commentary, and acoustic music, he proved that an ephemeral, biodegradable grass figure could carry the same philosophical gravity as gilded leather puppets.',
    keyFigures: 'Ki Slamet Gundono (Suket Indonesia troupe)',
    culturalShift: 'Elevated Wayang Suket from village toy to expressive contemporary theater.',
  },
  {
    id: 'pentingsari-today',
    period: 'Present Day',
    title: 'Eco-Cultural Preservation in Pentingsari',
    location: 'Desa Wisata Pentingsari, Sleman, Yogyakarta',
    summary:
      'Today, eco-cultural villages such as Pentingsari on the fertile slopes of Mount Merapi teach Wayang Suket weaving to visiting students, including participants of the Sekolah Global Mandiri Jakarta Cul.Ex program. Learning to weave grass connects young generations directly to sustainable materials, patience, and Javanese oral traditions.',
    keyFigures: 'Pentingsari local guides, artisans, and visiting student explorers',
    culturalShift: 'Integrates heritage craft with eco-tourism and youth cultural education.',
  },
];

export const ANATOMY_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'makuta',
    label: 'Crown & Headdress',
    javaneseTerm: 'Makuta & Gelung',
    x: 50,
    y: 16,
    technique:
      'Formed by bending double-bundled mendong stalks into tight spiral loops and securing the crest with a cross-stitch lock.',
    meaning:
      'Signifies character status and inner temperament—curved crescent crests mark noble knights, while simple knots represent humble sages.',
  },
  {
    id: 'pasuryan',
    label: 'Facial Profile',
    javaneseTerm: 'Pasuryan',
    x: 42,
    y: 28,
    technique:
      'A folded triangular nose bridge and angled chin constructed from flattened grass blades without cutting.',
    meaning:
      'In Javanese puppetry, a downward-tilted gaze reflects refined self-control (alus), whereas a raised profile signals boldness (gagah).',
  },
  {
    id: 'badan',
    label: 'Woven Torso',
    javaneseTerm: 'Badan Anyaman',
    x: 50,
    y: 48,
    technique:
      'Built with alternating warp-and-weft grass strands (anyaman tikar) wrapped tightly around a central spine for structural rigidity.',
    meaning:
      'Represents balance between strength and impermanence; woven from earth-grown grass that eventually returns cleanly to soil.',
  },
  {
    id: 'tangan',
    label: 'Articulated Arms',
    javaneseTerm: 'Tangan & Tuding',
    x: 74,
    y: 52,
    technique:
      'Braided three-strand grass ropes attached at the shoulders with loose loop hinges so thin bamboo rods can animate gestures.',
    meaning:
      'Allows the dalang to express emotion, dialogue, and martial movements during a blencong oil-lamp shadow performance.',
  },
  {
    id: 'gapit',
    label: 'Bamboo Spine Handle',
    javaneseTerm: 'Gapit & Cempurit',
    x: 50,
    y: 84,
    technique:
      'A shaved bamboo skewer inserted gently through the woven torso, anchoring the figure upright into a banana-trunk stage.',
    meaning:
      'Acts as the axis of life—when held by the puppeteer, the grass figure springs into motion; when released, it rests in stillness.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Harvesting Mendong Grass',
    duration: 'Day 1',
    description:
      'Artisans select mature Fimbristylis globulosa (rumput mendong) stalks along damp riverbanks and paddies—prized for long, triangular hollow stems that resist snapping.',
  },
  {
    step: '02',
    title: 'Sun-Curing & Conditioning',
    duration: 'Days 2–10',
    description:
      'Green stalks are laid flat on bamboo racks under gentle tropical sun until moisture drops, turning fibers golden-amber while retaining natural pliability.',
  },
  {
    step: '03',
    title: 'Re-Hydrating & Splitting',
    duration: 'Workshop Prep',
    description:
      'Before weaving, artisans mist the dried grass lightly with water or morning dew. Dampened stalks bend around tight angles without cracking.',
  },
  {
    step: '04',
    title: 'Knotting & Bamboo Mounting',
    duration: '1–2 Hours',
    description:
      'Starting from the crown downward, continuous stalks are braided into torso and limbs, trimmed cleanly, and fitted onto slender bamboo rods.',
  },
];

export const PENTINGSARI_TABS: FieldNoteTab[] = [
  {
    id: 'village-context',
    index: '01',
    title: 'Desa Wisata Pentingsari',
    subtitle: 'Living Heritage on the Slopes of Mount Merapi',
    paragraphs: [
      'Situated in Umbulharjo, Cangkringan, Sleman Regency—roughly 22 kilometers north of central Yogyakarta—Pentingsari is internationally recognized as an award-winning sustainable cultural and agricultural tourism village.',
      'Surrounded by deep river valleys, coffee and snake-fruit (salak) groves, and traditional Javanese joglo pavilions, the community preserves daily rural crafts—from gamelan music and batik to wayang suket workshops—so visitors experience heritage through direct hands-on participation.',
    ],
    highlights: [
      { label: 'Location', value: 'Sleman, Yogyakarta' },
      { label: 'Elevation', value: '~650m above sea level' },
      { label: 'Heritage Focus', value: 'Eco-Culture & Craft' },
    ],
  },
  {
    id: 'culex-workshop',
    index: '02',
    title: 'Sekolah Global Mandiri Cul.Ex',
    subtitle: 'Guided by Pak Maryanto · Hands-On Craftsmanship',
    paragraphs: [
      'During the Cultural Exploration (Cul.Ex) expedition by Sekolah Global Mandiri Jakarta, students stepped outside textbooks to sit on woven mats inside Pentingsari’s open-air pavilion under the patient guidance of local master mentor Pak Maryanto.',
      'Holding bundles of dried grass stalks, Pak Maryanto demonstrated each foundational fold and locking knot step by step—showing students how patience, finger tension, and geometry transform simple stalks into an expressive shadow puppet.',
    ],
    highlights: [
      { label: 'Workshop Mentor', value: 'Pak Maryanto (Pentingsari)' },
      { label: 'Program', value: 'Cultural Exploration (Cul.Ex)' },
      { label: 'School', value: 'Sekolah Global Mandiri Jakarta' },
    ],
  },
  {
    id: 'ecological-values',
    index: '03',
    title: 'Philosophy & Sustainability',
    subtitle: 'What Humble Grass Teaches Modern Makers',
    paragraphs: [
      'Unlike plastic toys or chemically tanned hides, Wayang Suket is 100% biodegradable, zero-waste, and locally renewable. Every stalk is gathered responsibly from village wetlands and assembled without synthetic glue.',
      'In Javanese philosophy, grass (suket) symbolizes humility and resilience—bent by wind yet never broken, growing quietly close to the earth while nurturing life around it.',
    ],
    highlights: [
      { label: 'Material Footprint', value: '100% Biodegradable' },
      { label: 'Adhesives Used', value: 'None (Interlocking Knots)' },
      { label: 'Core Lesson', value: 'Humility & Eco-Stewardship' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which native plant is traditionally favored for weaving durable Wayang Suket puppets?',
    options: [
      'Mendong sedge grass (Fimbristylis globulosa)',
      'Dried coconut palm bark',
      'Synthetic rattan fiber',
      'Wild bamboo leaves',
    ],
    correctIndex: 0,
    explanation:
      'Rumput mendong has long, flexible, triangular stems that stay strong when sun-cured and lightly misted, allowing tight knots without snapping.',
  },
  {
    id: 2,
    question: 'Why did Wayang Suket originally emerge in rural Javanese communities?',
    options: [
      'As an official decree from royal palace courts',
      'As an accessible folk craft for villagers and children who could not afford leather puppets',
      'As a decorative export item for European museums',
      'As a waterproof replacement for wooden masks',
    ],
    correctIndex: 1,
    explanation:
      'Traditional carved buffalo-leather Wayang Kulit was expensive, so farmers and elders wove free river grass into puppets for community storytelling and play.',
  },
  {
    id: 3,
    question: 'Which legendary artist popularized contemporary Wayang Suket theater on national stages?',
    options: [
      'Raden Saleh',
      'Ki Slamet Gundono',
      'Affandi',
      'Ki Narto Sabdo',
    ],
    correctIndex: 1,
    explanation:
      'Ki Slamet Gundono transformed Wayang Suket in Surakarta into vibrant contemporary theater blending grass puppets, music, and social reflection, building on Purbalingga master Mbah Gepuk’s craft.',
  },
  {
    id: 4,
    question: 'Where is Desa Wisata Pentingsari—the Cul.Ex host village—located?',
    options: [
      'On the southern coast of Bali',
      'On the fertile slopes of Mount Merapi in Sleman, Yogyakarta',
      'Inside central Jakarta heritage district',
      'Along the river delta of Surabaya',
    ],
    correctIndex: 1,
    explanation:
      'Desa Wisata Pentingsari sits in Cangkringan, Sleman Regency on the slopes of Mount Merapi, renowned for community-led eco-cultural tourism.',
  },
  {
    id: 5,
    question: 'What happens to dried mendong grass right before an artisan begins knotting tight joints?',
    options: [
      'It is soaked in oil paint for stiffness',
      'It is boiled in salt water for three hours',
      'It is lightly misted with water to restore pliability',
      'It is glued onto cardboard templates',
    ],
    correctIndex: 2,
    explanation:
      'Artisans lightly mist sun-cured mendong stalks so the natural fibers soften just enough to fold tightly around crowns and limbs without splitting.',
  },
];
