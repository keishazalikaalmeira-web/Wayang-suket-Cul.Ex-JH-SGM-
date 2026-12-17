import { useId } from 'react';
import { GRASS_TONES, PuppetConfig, StageLightingMode } from '../types/puppet';

interface WayangPuppetSvgProps {
  config: PuppetConfig;
  lightingMode: StageLightingMode;
  isAnimating?: boolean;
  className?: string;
}

export function WayangPuppetSvg({
  config,
  lightingMode,
  isAnimating = false,
  className = '',
}: WayangPuppetSvgProps) {
  const uid = useId().replace(/:/g, '');
  const palette = GRASS_TONES[config.grassTone];
  const isShadow = lightingMode === 'blencong';

  // Pattern spacing shrinks as weaveDensity increases (1 -> 14px, 5 -> 5.5px)
  const gridSpacing = Math.max(5.5, 16 - config.weaveDensity * 2.1);
  const patternId = `grass-weave-${uid}`;
  const braidPatternId = `grass-braid-${uid}`;
  const glowId = `blencong-glow-${uid}`;

  const fillColor = isShadow ? '#1B1510' : `url(#${patternId})`;
  const secondaryFill = isShadow ? '#221A13' : `url(#${braidPatternId})`;
  const strokeColor = isShadow ? '#402B17' : palette.stroke;
  const bambooColor = isShadow ? '#120D09' : palette.bamboo;

  return (
    <svg
      viewBox="0 0 420 500"
      className={`${className} ${isAnimating ? 'animate-puppet-sway' : ''}`}
      role="img"
      aria-label={`Virtual Wayang Suket puppet named ${config.name}`}
    >
      <defs>
        {/* Cross-hatch woven mendong grass texture */}
        <pattern
          id={patternId}
          width={gridSpacing}
          height={gridSpacing}
          patternUnits="userSpaceOnUse"
        >
          <rect width={gridSpacing} height={gridSpacing} fill={palette.base} />
          <path
            d={`M 0 ${gridSpacing * 0.3} L ${gridSpacing} ${gridSpacing * 0.3}`}
            stroke={palette.highlight}
            strokeWidth={1.3}
            strokeOpacity={0.7}
          />
          <path
            d={`M 0 ${gridSpacing * 0.78} L ${gridSpacing} ${gridSpacing * 0.78}`}
            stroke={palette.weaveLine}
            strokeWidth={1.1}
            strokeOpacity={0.55}
          />
          <path
            d={`M ${gridSpacing * 0.5} 0 L ${gridSpacing * 0.5} ${gridSpacing}`}
            stroke={palette.weaveLine}
            strokeWidth={1.2}
            strokeOpacity={0.45}
          />
        </pattern>

        {/* Diagonal braided pattern for crowns & lower robes */}
        <pattern
          id={braidPatternId}
          width={gridSpacing * 1.2}
          height={gridSpacing * 1.2}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <rect width={gridSpacing * 1.2} height={gridSpacing * 1.2} fill={palette.highlight} />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={gridSpacing * 1.2}
            stroke={palette.weaveLine}
            strokeWidth={1.6}
            strokeOpacity={0.65}
          />
          <line
            x1={gridSpacing * 0.6}
            y1="0"
            x2={gridSpacing * 0.6}
            y2={gridSpacing * 1.2}
            stroke={palette.stroke}
            strokeWidth={1.1}
            strokeOpacity={0.45}
          />
        </pattern>

        {/* Blencong oil-lamp radial backdrop glow */}
        <radialGradient id={glowId} cx="50%" cy="42%" r="54%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#D97706" stopOpacity="0.6" />
          <stop offset="78%" stopColor="#78350F" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#1C140D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blencong oil lamp illumination behind puppet */}
      {isShadow && (
        <circle
          cx="210"
          cy="215"
          r="210"
          fill={`url(#${glowId})`}
          className="animate-blencong"
        />
      )}

      {/* Central Gapit (Split Bamboo Spine Rod) */}
      <g>
        <rect x="206" y="70" width="8" height="410" rx="4" fill={bambooColor} />
        {/* Bamboo internode rings */}
        <line x1="205" y1="355" x2="215" y2="355" stroke={strokeColor} strokeWidth="2" />
        <line x1="205" y1="425" x2="215" y2="425" stroke={strokeColor} strokeWidth="2" />
        {/* Banana-trunk stage mount base */}
        <path
          d="M120 468 Q210 456 300 468 L308 486 Q210 478 112 486 Z"
          fill={isShadow ? '#15100B' : '#5E6D3E'}
          stroke={isShadow ? '#2B2015' : '#3B4725'}
          strokeWidth="1.5"
        />
      </g>

      {/* Lower Robe / Kain */}
      <g>
        {config.robe === 'warrior-stride' && (
          <g>
            <path
              d="M180 268 L240 268 L268 380 L232 384 L210 315 L186 384 L152 380 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Grass fringe anklets */}
            <path
              d="M150 378 L188 384 M230 384 L270 378"
              stroke={strokeColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {config.robe === 'flowing-sarong' && (
          <g>
            <path
              d="M182 268 L238 268 L256 384 Q210 398 164 384 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M178 308 Q210 322 242 308 M172 346 Q210 360 248 346"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />
          </g>
        )}

        {config.robe === 'ceremonial-base' && (
          <g>
            <path
              d="M168 262 L252 262 Q272 340 250 386 Q210 400 170 386 Q148 340 168 262 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.2"
            />
            {/* Woven waist sash */}
            <rect
              x="166"
              y="260"
              width="88"
              height="16"
              rx="6"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        )}
      </g>

      {/* Left Arm (Pivot at shoulder x=174, y=172) */}
      <g transform={`rotate(${config.leftArmAngle}, 174, 172)`}>
        {config.arms === 'warrior-stance' && (
          <g>
            <path
              d="M174 172 L126 208 L108 272"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M174 172 L126 208 L108 272"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Grass fist */}
            <circle cx="107" cy="276" r="8" fill={secondaryFill} stroke={strokeColor} strokeWidth="2" />
            {/* Tuding rod */}
            <line x1="107" y1="284" x2="112" y2="438" stroke={bambooColor} strokeWidth="3.2" />
          </g>
        )}

        {config.arms === 'graceful-curve' && (
          <g>
            <path
              d="M174 172 Q132 198 118 238 Q112 262 94 274"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M174 172 Q132 198 118 238 Q112 262 94 274"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M94 274 L82 268 M94 274 L85 282" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="94" y1="276" x2="104" y2="438" stroke={bambooColor} strokeWidth="3" />
          </g>
        )}

        {config.arms === 'bow-ready' && (
          <g>
            <path
              d="M174 172 L114 178 L88 214"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M174 172 L114 178 L88 214"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Woven grass bow */}
            <path
              d="M84 152 Q62 214 86 276"
              fill="none"
              stroke={strokeColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line x1="84" y1="154" x2="86" y2="274" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="88" y1="216" x2="98" y2="438" stroke={bambooColor} strokeWidth="3" />
          </g>
        )}

        {config.arms === 'sage-gesture' && (
          <g>
            <path
              d="M170 182 Q132 222 142 266"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M170 182 Q132 222 142 266"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line x1="142" y1="268" x2="146" y2="438" stroke={bambooColor} strokeWidth="3" />
          </g>
        )}
      </g>

      {/* Right Arm (Pivot at shoulder x=246, y=172) */}
      <g transform={`rotate(${config.rightArmAngle}, 246, 172)`}>
        {config.arms === 'warrior-stance' && (
          <g>
            <path
              d="M246 172 L294 204 L310 268"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M246 172 L294 204 L310 268"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="311" cy="272" r="8" fill={secondaryFill} stroke={strokeColor} strokeWidth="2" />
            <line x1="311" y1="280" x2="306" y2="438" stroke={bambooColor} strokeWidth="3.2" />
          </g>
        )}

        {config.arms === 'graceful-curve' && (
          <g>
            <path
              d="M246 172 Q286 196 300 236 Q308 260 324 272"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M246 172 Q286 196 300 236 Q308 260 324 272"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M324 272 L336 266 M324 272 L333 280" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="324" y1="274" x2="314" y2="438" stroke={bambooColor} strokeWidth="3" />
          </g>
        )}

        {config.arms === 'bow-ready' && (
          <g>
            <path
              d="M246 172 L286 194 L274 246"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M246 172 L286 194 L274 246"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="274" y1="248" x2="282" y2="438" stroke={bambooColor} strokeWidth="3" />
          </g>
        )}

        {config.arms === 'sage-gesture' && (
          <g>
            <path
              d="M250 182 Q294 206 304 166"
              fill="none"
              stroke={isShadow ? '#1B1510' : palette.base}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M250 182 Q294 206 304 166"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line x1="304" y1="168" x2="310" y2="438" stroke={bambooColor} strokeWidth="3" />
          </g>
        )}
      </g>

      {/* Torso / Badan */}
      <g>
        {config.torso === 'warrior-broad' && (
          <g>
            <path
              d="M164 160 L256 160 L238 268 L182 268 Z"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Shoulder knot straps */}
            <path
              d="M174 160 L210 210 L246 160"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
            />
          </g>
        )}

        {config.torso === 'noble-slim' && (
          <g>
            <path
              d="M176 160 L244 160 L228 268 L192 268 Z"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M186 198 L234 198 M190 232 L230 232"
              stroke={strokeColor}
              strokeWidth="1.8"
              strokeOpacity="0.7"
            />
          </g>
        )}

        {config.torso === 'sage-round' && (
          <g>
            <path
              d="M178 164 Q146 212 168 264 L252 264 Q274 212 242 164 Z"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2.4"
            />
            <circle cx="210" cy="216" r="16" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeDasharray="4 3" />
          </g>
        )}

        {config.torso === 'diamond-lattice' && (
          <g>
            <path
              d="M168 160 L252 160 L234 268 L186 268 Z"
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Woven diamond medallion */}
            <polygon
              points="210,174 234,214 210,254 186,214"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        )}

        {/* Grass collar knot */}
        <path
          d="M188 156 Q210 170 232 156"
          fill="none"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* Head & Crown Assembly (Pivot at neck x=210, y=156) */}
      <g transform={`rotate(${config.headTilt}, 210, 156)`}>
        {/* Neck */}
        <rect
          x="200"
          y="138"
          width="20"
          height="22"
          rx="4"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2"
        />

        {/* Classic Javanese Wayang Facial Profile (Pasuryan facing left) */}
        <path
          d="M192 98 L226 98 L230 132 L208 144 L170 128 L182 114 Z"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Woven eye slit (allows light through during Blencong mode) */}
        <ellipse
          cx="196"
          cy="115"
          rx="5.5"
          ry="2.6"
          fill={isShadow ? '#FDE68A' : strokeColor}
          fillOpacity={isShadow ? 0.85 : 0.9}
        />

        {/* Modular Crown / Headpiece */}
        {config.crown === 'supit-urang' && (
          <g>
            {/* Iconic curved shrimp-claw lock (Gelung Supit Urang) */}
            <path
              d="M190 100 C182 54, 232 26, 254 52 C264 64, 246 84, 228 98 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.4"
            />
            <path
              d="M204 82 C202 62, 228 48, 240 60"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        )}

        {config.crown === 'topong' && (
          <g>
            <path
              d="M188 100 L196 52 L212 34 L228 52 L232 100 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M192 84 L230 84 M194 68 L228 68" stroke={strokeColor} strokeWidth="1.8" />
          </g>
        )}

        {config.crown === 'mahkota' && (
          <g>
            <path
              d="M184 100 L180 60 L200 72 L212 40 L224 72 L242 58 L232 100 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        )}

        {config.crown === 'semar-bun' && (
          <g>
            <circle cx="228" cy="88" r="17" fill={secondaryFill} stroke={strokeColor} strokeWidth="2.3" />
            <path
              d="M216 88 Q228 76 240 88"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.8"
            />
          </g>
        )}

        {config.crown === 'srikandi-crest' && (
          <g>
            <path
              d="M192 100 C188 68, 220 42, 242 58 C254 66, 248 92, 228 100 Z"
              fill={secondaryFill}
              stroke={strokeColor}
              strokeWidth="2.2"
            />
            <path
              d="M242 58 C258 46, 268 58, 256 74"
              fill="none"
              stroke={strokeColor}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Decorative woven ear ornament (Sumping) */}
        <path
          d="M222 106 Q238 112 232 128"
          fill="none"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
