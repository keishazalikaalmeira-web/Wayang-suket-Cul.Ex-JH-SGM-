import { useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Download,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sun,
  Trash2,
} from 'lucide-react';
import {
  ARCHETYPE_PRESETS,
  ArmStyle,
  CrownStyle,
  GRASS_TONES,
  GrassToneId,
  PuppetConfig,
  RobeStyle,
  StageLightingMode,
  TorsoStyle,
} from '../types/puppet';
import { WayangPuppetSvg } from './WayangPuppetSvg';

const STORAGE_KEY = 'sgm_culex_wayang_suket_gallery_v1';

const CROWN_OPTIONS: { id: CrownStyle; label: string }[] = [
  { id: 'supit-urang', label: 'Supit Urang' },
  { id: 'topong', label: 'Topong' },
  { id: 'mahkota', label: 'Mahkota' },
  { id: 'srikandi-crest', label: 'Srikandi' },
  { id: 'semar-bun', label: 'Sage Bun' },
];

const TORSO_OPTIONS: { id: TorsoStyle; label: string }[] = [
  { id: 'warrior-broad', label: 'Broad Warrior' },
  { id: 'noble-slim', label: 'Slim Noble' },
  { id: 'diamond-lattice', label: 'Diamond Weave' },
  { id: 'sage-round', label: 'Sage Round' },
];

const ARM_OPTIONS: { id: ArmStyle; label: string }[] = [
  { id: 'warrior-stance', label: 'Warrior Fist' },
  { id: 'graceful-curve', label: 'Dance Curve' },
  { id: 'bow-ready', label: 'Archer Bow' },
  { id: 'sage-gesture', label: 'Sage Gesture' },
];

const ROBE_OPTIONS: { id: RobeStyle; label: string }[] = [
  { id: 'warrior-stride', label: 'Warrior Stride' },
  { id: 'flowing-sarong', label: 'Flowing Sarong' },
  { id: 'ceremonial-base', label: 'Wide Base' },
];

const WEAVE_LABELS = ['Loose Folk', 'Open Reed', 'Balanced', 'Tight Craft', 'Master Knot'];

function createDefaultPuppet(): PuppetConfig {
  return {
    ...ARCHETYPE_PRESETS[0].config,
    id: `puppet-${Date.now()}`,
  };
}

export function VirtualWayangMaker() {
  const [config, setConfig] = useState<PuppetConfig>(createDefaultPuppet);
  const [lightingMode, setLightingMode] = useState<StageLightingMode>('daylight');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [savedPuppets, setSavedPuppets] = useState<PuppetConfig[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PuppetConfig[]) : [];
    } catch {
      return [];
    }
  });
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const stageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPuppets));
    } catch {
      // Ignore storage quota issues silently
    }
  }, [savedPuppets]);

  const showToast = (msg: string) => {
    setFeedbackMessage(msg);
    window.setTimeout(() => {
      setFeedbackMessage((current) => (current === msg ? '' : current));
    }, 3200);
  };

  const applyPreset = (presetId: string) => {
    const found = ARCHETYPE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setConfig({
      ...found.config,
      id: `puppet-${Date.now()}`,
    });
  };

  const handleRandomize = () => {
    const crowns: CrownStyle[] = ['supit-urang', 'topong', 'mahkota', 'semar-bun', 'srikandi-crest'];
    const torsos: TorsoStyle[] = ['warrior-broad', 'noble-slim', 'sage-round', 'diamond-lattice'];
    const arms: ArmStyle[] = ['graceful-curve', 'warrior-stance', 'bow-ready', 'sage-gesture'];
    const robes: RobeStyle[] = ['warrior-stride', 'flowing-sarong', 'ceremonial-base'];
    const tones: GrassToneId[] = ['meadow-sage', 'sun-gold', 'vintage-amber', 'smoked-bronze'];

    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

    setConfig((prev) => ({
      ...prev,
      archetype: 'Custom Creation',
      crown: pick(crowns),
      torso: pick(torsos),
      arms: pick(arms),
      robe: pick(robes),
      grassTone: pick(tones),
      weaveDensity: Math.floor(Math.random() * 5) + 1,
      leftArmAngle: Math.floor(Math.random() * 80) - 45,
      rightArmAngle: Math.floor(Math.random() * 80) - 35,
      headTilt: Math.floor(Math.random() * 24) - 12,
    }));
  };

  const handleReset = () => {
    setConfig(createDefaultPuppet());
    setIsAnimating(false);
    setLightingMode('daylight');
    showToast('Reset to Bima Suket baseline.');
  };

  const handleSaveToGallery = () => {
    const entry: PuppetConfig = {
      ...config,
      id: `saved-${Date.now()}`,
      name: config.name.trim() || 'Untitled Wayang Suket',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setSavedPuppets((prev) => [entry, ...prev].slice(0, 12));
    showToast(`Saved "${entry.name}" to your exhibition gallery.`);
  };

  const handleDeleteSaved = (id: string) => {
    setSavedPuppets((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDownloadCard = async () => {
    const svgEl = stageWrapperRef.current?.querySelector('svg');
    if (!svgEl) return;

    try {
      const clonedSvg = svgEl.cloneNode(true) as SVGSVGElement;
      clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      const serialized = new XMLSerializer().serializeToString(clonedSvg);
      const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 960;
        canvas.height = 1140;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          return;
        }

        // Archival card background
        ctx.fillStyle = lightingMode === 'blencong' ? '#1A1410' : '#FBF9F5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Outer frame border
        ctx.strokeStyle = lightingMode === 'blencong' ? '#57422D' : '#D6CEBE';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

        // Header label
        ctx.fillStyle = lightingMode === 'blencong' ? '#D6C7B2' : '#57534E';
        ctx.font = '500 18px "IBM Plex Mono", monospace';
        ctx.fillText('WAYANG SUKET ARCHIVE · CUL.EX PENTINGSARI', 64, 84);

        // Draw puppet centered
        ctx.drawImage(img, 130, 120, 700, 830);

        // Footer divider
        ctx.strokeStyle = lightingMode === 'blencong' ? '#3E2F20' : '#E2DBC9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(64, 965);
        ctx.lineTo(canvas.width - 64, 965);
        ctx.stroke();

        // Puppet Title
        ctx.fillStyle = lightingMode === 'blencong' ? '#FBF9F5' : '#1C1917';
        ctx.font = '600 34px "Fraunces", Georgia, serif';
        ctx.fillText(config.name || 'Untitled Wayang Suket', 64, 1015);

        // Moral Note & Attribution
        ctx.fillStyle = lightingMode === 'blencong' ? '#D6C7B2' : '#44403C';
        ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
        const note = (config.moralNote || 'Hand-woven virtual mendong grass puppet.').slice(0, 74);
        ctx.fillText(note, 64, 1052);

        ctx.fillStyle = lightingMode === 'blencong' ? '#A89680' : '#78716C';
        ctx.font = '500 16px "IBM Plex Mono", monospace';
        ctx.fillText(
          `Sekolah Global Mandiri Jakarta · ${GRASS_TONES[config.grassTone].label} · Weave Level ${config.weaveDensity}/5`,
          64,
          1088
        );

        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        const slug = (config.name || 'wayang-suket')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-');
        link.download = `${slug}-card.png`;
        link.href = pngUrl;
        link.click();
        URL.revokeObjectURL(url);
        showToast('Downloaded exhibition card PNG.');
      };
      img.src = url;
    } catch {
      showToast('Could not export card in this browser.');
    }
  };

  return (
    <section id="studio" className="py-16 sm:py-24 border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-2">
              03. Virtual Wayang Suket Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
              Weave & Perform Your Grass Puppet
            </h2>
            <p className="mt-3 text-base text-[#44403C] leading-relaxed">
              Select a Javanese archetype or customize every braided part, adjust curing tone and
              weave tightness, then switch to <em>Blencong</em> oil-lamp theater lighting to pose
              your silhouette.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#D6CEBE] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Randomize</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#D6CEBE] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Two-Zone Sandbox Layout (60% Interactive Stage / 40% Control Deck) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Interactive Puppet Stage */}
          <div className="lg:col-span-7 space-y-5">
            <div
              className={`rounded-xl border transition-colors duration-300 overflow-hidden ${
                lightingMode === 'blencong'
                  ? 'bg-[#1A1410] border-[#423222] text-[#FBF9F5]'
                  : 'bg-[#F3EFE6] border-[#D6CEBE] text-[#1C1917]'
              }`}
            >
              {/* Stage Toolbar */}
              <div
                className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
                  lightingMode === 'blencong' ? 'border-[#33261A]' : 'border-[#E2DBC9]'
                }`}
              >
                {/* Lighting Mode Switch */}
                <div
                  className={`inline-flex items-center p-1 rounded-lg ${
                    lightingMode === 'blencong' ? 'bg-[#292018]' : 'bg-[#E6E0D3]'
                  }`}
                  role="group"
                  aria-label="Stage lighting mode"
                >
                  <button
                    type="button"
                    onClick={() => setLightingMode('daylight')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      lightingMode === 'daylight'
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-sm'
                        : 'text-[#A89680] hover:text-[#FBF9F5]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Daylight Craft</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightingMode('blencong')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      lightingMode === 'blencong'
                        ? 'bg-[#92400E] text-[#FBF9F5] shadow-sm'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Blencong Shadow</span>
                  </button>
                </div>

                {/* Perform Animation Toggle */}
                <button
                  type="button"
                  onClick={() => setIsAnimating((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isAnimating
                      ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                      : lightingMode === 'blencong'
                        ? 'bg-[#292018] text-[#E7DED1] border-[#423222] hover:bg-[#382B20]'
                        : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAnimating ? 'Pause Motion' : 'Perform Movement'}</span>
                </button>
              </div>

              {/* Puppet Canvas Viewport */}
              <div
                ref={stageWrapperRef}
                className="relative px-4 py-6 sm:py-8 flex items-center justify-center min-h-[430px] sm:min-h-[490px]"
              >
                <WayangPuppetSvg
                  config={config}
                  lightingMode={lightingMode}
                  isAnimating={isAnimating}
                  className="w-full max-w-[350px] h-auto select-none"
                />
              </div>

              {/* Stage Caption & Live Pose Sliders */}
              <div
                className={`px-5 py-4 border-t ${
                  lightingMode === 'blencong'
                    ? 'border-[#33261A] bg-[#211A14]'
                    : 'border-[#E2DBC9] bg-[#FBF9F5]'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="left-arm-slider" className="font-medium">
                        Left Arm Angle
                      </label>
                      <span className="font-mono tabular-nums opacity-75">
                        {config.leftArmAngle}°
                      </span>
                    </div>
                    <input
                      id="left-arm-slider"
                      type="range"
                      min={-65}
                      max={45}
                      value={config.leftArmAngle}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          leftArmAngle: Number(e.target.value),
                        }))
                      }
                      className="w-full craft-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="right-arm-slider" className="font-medium">
                        Right Arm Angle
                      </label>
                      <span className="font-mono tabular-nums opacity-75">
                        {config.rightArmAngle}°
                      </span>
                    </div>
                    <input
                      id="right-arm-slider"
                      type="range"
                      min={-45}
                      max={65}
                      value={config.rightArmAngle}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          rightArmAngle: Number(e.target.value),
                        }))
                      }
                      className="w-full craft-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="head-tilt-slider" className="font-medium">
                        Head Tilt
                      </label>
                      <span className="font-mono tabular-nums opacity-75">{config.headTilt}°</span>
                    </div>
                    <input
                      id="head-tilt-slider"
                      type="range"
                      min={-18}
                      max={18}
                      value={config.headTilt}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          headTilt: Number(e.target.value),
                        }))
                      }
                      className="w-full craft-slider"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Export & Save Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#F3EFE6] border border-[#E2DBC9]">
              <div className="text-xs text-[#57534E]">
                {feedbackMessage ? (
                  <span className="font-medium text-[#14532D]">{feedbackMessage}</span>
                ) : (
                  <span>
                    Save to your browser gallery or export a high-resolution card for your Cul.Ex
                    presentation.
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSaveToGallery}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] bg-[#FBF9F5] hover:bg-[#EAE3D5] border border-[#D6CEBE] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>Save to Gallery</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Card (PNG)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Zone: Modular Craft Control Deck */}
          <div className="lg:col-span-5 rounded-xl bg-[#F3EFE6] border border-[#E2DBC9] p-6 space-y-6">
            {/* Character Archetypes */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-2.5">
                01. Starting Archetype
              </p>
              <div className="flex flex-wrap gap-2">
                {ARCHETYPE_PRESETS.map((preset) => {
                  const isActive = config.archetype === preset.label;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                          : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:bg-[#EAE3D5]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Puppet Name & Story */}
            <div className="grid grid-cols-1 gap-3 pt-4 border-t border-[#E2DBC9]">
              <div>
                <label
                  htmlFor="puppet-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1.5"
                >
                  Puppet Title
                </label>
                <input
                  id="puppet-name"
                  type="text"
                  maxLength={40}
                  value={config.name}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Name your creation..."
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                />
              </div>

              <div>
                <label
                  htmlFor="puppet-note"
                  className="block text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1.5"
                >
                  Character Moral / Story Note
                </label>
                <input
                  id="puppet-note"
                  type="text"
                  maxLength={85}
                  value={config.moralNote}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, moralNote: e.target.value }))
                  }
                  placeholder="What value does this character teach?"
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                />
              </div>
            </div>

            {/* Modular Woven Components */}
            <div className="space-y-4 pt-4 border-t border-[#E2DBC9]">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-2">
                  Crown (Makuta)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CROWN_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          crown: opt.id,
                          archetype: 'Custom Creation',
                        }))
                      }
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        config.crown === opt.id
                          ? 'bg-[#1C1917] text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] text-[#44403C] border border-[#D6CEBE] hover:bg-[#EAE3D5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-2">
                  Torso Weave (Badan)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TORSO_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          torso: opt.id,
                          archetype: 'Custom Creation',
                        }))
                      }
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        config.torso === opt.id
                          ? 'bg-[#1C1917] text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] text-[#44403C] border border-[#D6CEBE] hover:bg-[#EAE3D5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-2">
                  Arms & Props (Tangan)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ARM_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          arms: opt.id,
                          archetype: 'Custom Creation',
                        }))
                      }
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        config.arms === opt.id
                          ? 'bg-[#1C1917] text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] text-[#44403C] border border-[#D6CEBE] hover:bg-[#EAE3D5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-2">
                  Lower Robe (Kain)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ROBE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          robe: opt.id,
                          archetype: 'Custom Creation',
                        }))
                      }
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        config.robe === opt.id
                          ? 'bg-[#1C1917] text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] text-[#44403C] border border-[#D6CEBE] hover:bg-[#EAE3D5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grass Curing Tone & Weave Density */}
            <div className="space-y-4 pt-4 border-t border-[#E2DBC9]">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-2.5">
                  Mendong Curing Tone
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(GRASS_TONES) as GrassToneId[]).map((toneId) => {
                    const tone = GRASS_TONES[toneId];
                    const isSelected = config.grassTone === toneId;
                    return (
                      <button
                        key={toneId}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, grassTone: toneId }))}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FBF9F5] border-[#14532D] ring-1 ring-[#14532D]'
                            : 'bg-[#FBF9F5]/70 border-[#D6CEBE] hover:bg-[#FBF9F5]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0 border border-black/20"
                          style={{ backgroundColor: tone.base }}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-medium text-[#1C1917] truncate">
                            {tone.label}
                          </span>
                          <span className="block text-[10px] text-[#78716C] truncate">
                            {tone.curingNote}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label
                    htmlFor="weave-density-slider"
                    className="font-mono uppercase tracking-wider text-[#78716C]"
                  >
                    Weave Tightness
                  </label>
                  <span className="font-mono font-medium text-[#1C1917] tabular-nums">
                    Level {config.weaveDensity}/5 · {WEAVE_LABELS[config.weaveDensity - 1]}
                  </span>
                </div>
                <input
                  id="weave-density-slider"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={config.weaveDensity}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      weaveDensity: Number(e.target.value),
                    }))
                  }
                  className="w-full craft-slider"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Saved Local Exhibition Gallery */}
        {savedPuppets.length > 0 && (
          <div className="mt-12 pt-10 border-t border-[#E5DFD3]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  Your Saved Exhibition Collection
                </h3>
                <p className="text-sm text-[#57534E] mt-1">
                  Click any saved puppet to reload it onto the weaving stage.
                </p>
              </div>
              <span className="text-xs font-mono text-[#78716C] tabular-nums">
                {savedPuppets.length} Saved
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {savedPuppets.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#F3EFE6] border border-[#E2DBC9] p-4 flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setConfig(item);
                      showToast(`Loaded "${item.name}" onto stage.`);
                    }}
                    className="text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-lg"
                  >
                    <div className="aspect-[4/4] rounded-lg bg-[#FBF9F5] border border-[#E5DFD3] p-3 mb-3 flex items-center justify-center">
                      <WayangPuppetSvg
                        config={item}
                        lightingMode="daylight"
                        className="w-full h-full max-h-[160px]"
                      />
                    </div>
                    <p className="font-serif text-base font-medium text-[#1C1917] group-hover:text-[#14532D] transition-colors truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#57534E] mt-0.5 truncate">
                      {GRASS_TONES[item.grassTone].label} · Level {item.weaveDensity}/5
                    </p>
                  </button>

                  <div className="mt-3 pt-2.5 border-t border-[#E2DBC9] flex items-center justify-between text-xs text-[#78716C]">
                    <span className="font-mono">{item.createdAt ?? 'Saved'}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-1.5 text-[#78716C] hover:text-[#991B1B] rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
