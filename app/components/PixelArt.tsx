interface SpriteProps {
  className?: string;
}

const C60 = '#100F0C';
const C30 = '#F3EAD8';
const C10 = '#FFB000';

/** 16x16 Retro Mainframe Computer with blinking pixel cursor */
export function PixelComputer({ className = 'h-24 w-24' }: SpriteProps) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Monitor Chassis */}
      <rect x="2" y="1" width="12" height="1" fill={C30} />
      <rect x="1" y="2" width="1" height="8" fill={C30} />
      <rect x="14" y="2" width="1" height="8" fill={C30} />
      <rect x="2" y="10" width="12" height="1" fill={C30} />
      {/* Screen */}
      <rect x="2" y="2" width="12" height="8" fill={C60} />
      {/* Code lines */}
      <rect x="3" y="4" width="2" height="1" fill={C10} />
      <rect x="6" y="4" width="5" height="1" fill={C30} />
      <rect x="3" y="6" width="4" height="1" fill={C30} />
      <rect x="8" y="6" width="3" height="1" fill={C10} />
      <rect x="3" y="8" width="2" height="1" fill={C10} />
      {/* Blinking pixel cursor */}
      <rect x="6" y="8" width="2" height="1" fill={C10} className="anim-blink" />
      {/* Stand */}
      <rect x="6" y="11" width="4" height="1" fill={C30} />
      <rect x="4" y="12" width="8" height="1" fill={C30} />
      {/* Keyboard */}
      <rect x="2" y="13" width="12" height="2" fill={C30} />
      <rect x="3" y="14" width="2" height="1" fill={C60} />
      <rect x="6" y="14" width="4" height="1" fill={C60} />
      <rect x="11" y="14" width="2" height="1" fill={C10} />
    </svg>
  );
}

/** 12x12 Pixel Trophy with twinkling sparkle */
export function PixelTrophy({ className = 'h-7 w-7' }: SpriteProps) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="3" y="1" width="6" height="1" fill={C10} />
      <rect x="2" y="2" width="8" height="4" fill={C10} />
      <rect x="1" y="2" width="1" height="3" fill={C30} />
      <rect x="10" y="2" width="1" height="3" fill={C30} />
      <rect x="4" y="3" width="1" height="2" fill={C60} />
      <rect x="3" y="6" width="6" height="1" fill={C10} />
      <rect x="5" y="7" width="2" height="2" fill={C30} />
      <rect x="3" y="9" width="6" height="2" fill={C30} />
      <rect x="4" y="10" width="4" height="1" fill={C10} />
      {/* Twinkle pixel */}
      <rect x="10" y="0" width="1" height="1" fill={C30} className="anim-twinkle" />
    </svg>
  );
}

/** 12x12 Pixel CTF Shield */
export function PixelShield({ className = 'h-7 w-7' }: SpriteProps) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="1" width="8" height="1" fill={C30} />
      <rect x="1" y="2" width="10" height="4" fill={C30} />
      <rect x="2" y="6" width="8" height="2" fill={C30} />
      <rect x="3" y="8" width="6" height="1" fill={C30} />
      <rect x="4" y="9" width="4" height="1" fill={C30} />
      <rect x="5" y="10" width="2" height="1" fill={C30} />
      <rect x="3" y="3" width="6" height="4" fill={C60} />
      <rect x="5" y="3" width="2" height="5" fill={C10} />
      <rect x="4" y="5" width="4" height="1" fill={C10} />
    </svg>
  );
}

/** 12x12 Pixel Scholar Star */
export function PixelStar({ className = 'h-7 w-7' }: SpriteProps) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="5" y="1" width="2" height="2" fill={C10} />
      <rect x="4" y="3" width="4" height="1" fill={C10} />
      <rect x="1" y="4" width="10" height="2" fill={C10} />
      <rect x="3" y="6" width="6" height="2" fill={C10} />
      <rect x="2" y="8" width="3" height="2" fill={C10} />
      <rect x="7" y="8" width="3" height="2" fill={C10} />
      <rect x="5" y="4" width="2" height="2" fill={C30} />
    </svg>
  );
}

/** 16x16 Pixel CPU Chip */
export function PixelCpu({ className = 'h-7 w-7' }: SpriteProps) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="1" width="2" height="2" fill={C30} />
      <rect x="7" y="1" width="2" height="2" fill={C30} />
      <rect x="10" y="1" width="2" height="2" fill={C30} />
      <rect x="4" y="13" width="2" height="2" fill={C30} />
      <rect x="7" y="13" width="2" height="2" fill={C30} />
      <rect x="10" y="13" width="2" height="2" fill={C30} />
      <rect x="1" y="4" width="2" height="2" fill={C30} />
      <rect x="1" y="7" width="2" height="2" fill={C30} />
      <rect x="1" y="10" width="2" height="2" fill={C30} />
      <rect x="13" y="4" width="2" height="2" fill={C30} />
      <rect x="13" y="7" width="2" height="2" fill={C30} />
      <rect x="13" y="10" width="2" height="2" fill={C30} />
      <rect x="3" y="3" width="10" height="10" fill={C30} />
      <rect x="4" y="4" width="8" height="8" fill={C60} />
      <rect x="6" y="6" width="4" height="4" fill={C10} />
      <rect x="7" y="7" width="2" height="2" fill={C60} />
    </svg>
  );
}

/** 16x12 Pixel Retro Gamepad */
export function PixelGamepad({ className = 'h-7 w-7' }: SpriteProps) {
  return (
    <svg viewBox="0 0 16 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="2" width="12" height="8" fill={C30} />
      <rect x="1" y="3" width="1" height="6" fill={C30} />
      <rect x="14" y="3" width="1" height="6" fill={C30} />
      <rect x="3" y="3" width="10" height="6" fill={C60} />
      {/* D-pad */}
      <rect x="4" y="5" width="3" height="1" fill={C30} />
      <rect x="5" y="4" width="1" height="3" fill={C30} />
      {/* A/B buttons */}
      <rect x="10" y="6" width="1" height="1" fill={C10} />
      <rect x="12" y="5" width="1" height="1" fill={C10} />
    </svg>
  );
}

/** 14x14 Pixel Floppy Disk (Save Point / Contact) */
export function PixelFloppy({ className = 'h-7 w-7' }: SpriteProps) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="1" width="10" height="1" fill={C30} />
      <rect x="1" y="2" width="12" height="11" fill={C30} />
      <rect x="2" y="2" width="10" height="10" fill={C60} />
      {/* Metal shutter */}
      <rect x="4" y="2" width="6" height="4" fill={C30} />
      <rect x="8" y="3" width="1" height="2" fill={C60} />
      {/* Amber label */}
      <rect x="3" y="8" width="8" height="4" fill={C10} />
      <rect x="4" y="9" width="6" height="1" fill={C60} />
    </svg>
  );
}

/** 8x8 Blinking RPG Selection Arrow */
export function PixelArrow({ className = 'h-3 w-3' }: SpriteProps) {
  return (
    <svg viewBox="0 0 8 8" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="1" width="2" height="6" fill={C10} />
      <rect x="3" y="2" width="2" height="4" fill={C10} />
      <rect x="5" y="3" width="2" height="2" fill={C10} />
    </svg>
  );
}

/** Crisp Pixel-Art Cyberpunk City Skyline Strip */
export function PixelCyberSkyline({ className = 'h-24 w-full' }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 320 64"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect width="320" height="64" fill="#0B0A08" />
      {/* Rain / data streaks */}
      <rect x="26" y="4" width="1" height="8" fill={C10} opacity="0.45" />
      <rect x="82" y="10" width="1" height="9" fill={C30} opacity="0.3" />
      <rect x="148" y="2" width="1" height="10" fill={C10} opacity="0.5" />
      <rect x="224" y="8" width="1" height="8" fill={C30} opacity="0.3" />
      <rect x="284" y="4" width="1" height="10" fill={C10} opacity="0.45" />

      {/* Left Megastructures */}
      <rect x="6" y="24" width="28" height="40" fill="#171510" />
      <rect x="18" y="12" width="2" height="12" fill={C10} />
      <rect x="10" y="30" width="4" height="2" fill={C10} />
      <rect x="18" y="30" width="4" height="2" fill={C30} />
      <rect x="10" y="38" width="4" height="2" fill={C30} />
      <rect x="18" y="46" width="4" height="2" fill={C10} />

      <rect x="42" y="16" width="34" height="48" fill="#1F1C15" />
      <rect x="46" y="20" width="26" height="3" fill={C10} />
      <rect x="48" y="28" width="4" height="2" fill={C30} />
      <rect x="56" y="28" width="4" height="2" fill={C30} />
      <rect x="64" y="28" width="4" height="2" fill={C10} />
      <rect x="48" y="36" width="4" height="2" fill={C10} />
      <rect x="56" y="36" width="8" height="2" fill={C30} />

      <rect x="86" y="30" width="28" height="34" fill="#171510" />
      <rect x="92" y="36" width="6" height="2" fill={C10} />
      <rect x="102" y="42" width="6" height="2" fill={C30} />

      {/* Central Netrunner Spire */}
      <rect x="128" y="8" width="56" height="56" fill="#1F1C15" />
      <rect x="154" y="0" width="4" height="8" fill={C10} />
      <rect x="136" y="14" width="40" height="3" fill={C10} />
      <rect x="136" y="22" width="8" height="2" fill={C30} />
      <rect x="148" y="22" width="8" height="2" fill={C10} />
      <rect x="160" y="22" width="16" height="2" fill={C30} />
      <rect x="136" y="30" width="14" height="2" fill={C30} />
      <rect x="156" y="30" width="8" height="2" fill={C10} />
      <rect x="136" y="38" width="8" height="2" fill={C10} />
      <rect x="150" y="38" width="18" height="2" fill={C30} opacity="0.7" />

      {/* Right Towers */}
      <rect x="196" y="20" width="38" height="44" fill="#171510" />
      <rect x="202" y="26" width="26" height="3" fill={C30} />
      <rect x="202" y="34" width="6" height="2" fill={C10} />
      <rect x="212" y="34" width="10" height="2" fill={C30} />
      <rect x="202" y="42" width="10" height="2" fill={C10} />

      <rect x="246" y="14" width="40" height="50" fill="#1F1C15" />
      <rect x="266" y="4" width="2" height="10" fill={C30} />
      <rect x="252" y="22" width="28" height="3" fill={C10} />
      <rect x="252" y="30" width="6" height="2" fill={C30} />
      <rect x="262" y="30" width="6" height="2" fill={C10} />
      <rect x="272" y="30" width="6" height="2" fill={C30} />

      <rect x="294" y="30" width="22" height="34" fill="#171510" />
      <rect x="298" y="36" width="6" height="2" fill={C10} />

      {/* Horizon line */}
      <rect x="0" y="62" width="320" height="2" fill={C10} />
    </svg>
  );
}

/** Animated 4-bar Pixel Signal Indicator */
export function PixelSignal({ className = 'h-4 w-5' }: SpriteProps) {
  return (
    <svg viewBox="0 0 10 8" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="0" y="6" width="2" height="2" fill={C10} />
      <rect x="3" y="4" width="2" height="4" fill={C10} />
      <rect x="6" y="2" width="2" height="6" fill={C10} />
      <rect x="9" y="0" width="1" height="8" fill={C10} className="anim-signal" />
    </svg>
  );
}

/** Crisp Dataslate Barcode Strip */
export function PixelBarcode({ className = 'h-5 w-28' }: SpriteProps) {
  const bars = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2];
  let x = 0;
  return (
    <svg viewBox="0 0 64 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {bars.map((w, i) => {
        const curX = x;
        x += w + 1;
        return (
          <rect
            key={i}
            x={curX}
            y={0}
            width={w}
            height={12}
            fill={i % 5 === 0 ? C10 : C30}
            opacity={i % 5 === 0 ? 0.95 : 0.6}
          />
        );
      })}
    </svg>
  );
}

/** Crisp 8-Bit Corner Armor L-Bracket SVG */
export function CornerBracket({ corner }: { corner: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rot =
    corner === 'tl'
      ? ''
      : corner === 'tr'
        ? '-scale-x-100'
        : corner === 'bl'
          ? '-scale-y-100'
          : '-scale-x-100 -scale-y-100';

  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={`h-5 w-5 sm:h-6 sm:w-6 ${rot}`}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="24" height="5" fill={C10} />
      <rect x="0" y="0" width="5" height="24" fill={C10} />
      <rect x="5" y="5" width="4" height="4" fill={C30} />
      <rect x="16" y="1" width="4" height="2" fill={C60} />
      <rect x="1" y="16" width="2" height="4" fill={C60} />
    </svg>
  );
}
