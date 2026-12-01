import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface GlassShardDef {
  id: string;
  points: [number, number][];
  /** Horizontal distance magnitude (enters from -dx on left, exits to +dx on right) */
  dx: number;
  dy: number;
  rot: number;
  scale: number;
  stagger: number;
}

/**
 * 12-Shard Directional Left-to-Right Fractal Glass Tessellation:
 * Shards sweep in from the LEFT (-dx), lock seamlessly in center (0),
 * and shatter out to the RIGHT (+dx) as you scroll past.
 */
function buildFractalShards(): GlassShardDef[] {
  const grid: [number, number][][] = [
    [[0, 0], [31, 0], [67, 0], [100, 0]],
    [[0, 48], [28, 42], [64, 56], [100, 46]],
    [[0, 100], [36, 100], [72, 100], [100, 100]],
  ];

  const shards: GlassShardDef[] = [];
  let idx = 0;

  const makeShard = (pts: [number, number][], i: number): GlassShardDef => {
    const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
    const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;

    const hash = Math.sin(i * 12.9898 + 1.7) * 43758.5453;
    const rand = hash - Math.floor(hash);

    // Strong horizontal travel magnitude (130..240px), tiny vertical jitter (±6px)
    const dx = Math.round(130 + (1 - cx / 100) * 65 + rand * 45);
    const dy = Math.round((cy - 50) * 0.08 + (rand - 0.5) * 8);
    const rot = Math.round(5 + rand * 11);
    const scale = Number((0.92 + rand * 0.05).toFixed(2));
    // Left-to-right wave stagger
    const stagger = Number(((cx / 100) * 0.035).toFixed(3));

    return {
      id: `ps-${i}`,
      points: pts,
      dx,
      dy,
      rot,
      scale,
      stagger,
    };
  };

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const tl = grid[r][c];
      const tr = grid[r][c + 1];
      const bl = grid[r + 1][c];
      const br = grid[r + 1][c + 1];

      if ((r + c) % 2 === 0) {
        shards.push(makeShard([tl, tr, br], idx++));
        shards.push(makeShard([tl, br, bl], idx++));
      } else {
        shards.push(makeShard([tl, tr, bl], idx++));
        shards.push(makeShard([tr, br, bl], idx++));
      }
    }
  }

  return shards;
}

const FRACTAL_SHARDS = buildFractalShards();

/** 10 crisp flat 8-bit pixel flecks sweeping left -> right */
const PIXEL_FLECKS = Array.from({ length: 10 }, (_, i) => ({
  id: `pxf-${i}`,
  startX: 15 + ((i * 17) % 70),
  startY: 16 + ((i * 19) % 68),
  dx: 135 + (i % 4) * 35,
  dy: ((i % 3) - 1) * 6,
  size: i % 3 === 0 ? 6 : 4,
  amber: i % 3 !== 0,
}));

function PixelFleck({
  sp,
  progress,
  dispScale,
  noExit,
}: {
  sp: (typeof PIXEL_FLECKS)[number];
  progress: MotionValue<number>;
  dispScale: number;
  noExit: boolean;
}) {
  const dx = sp.dx * dispScale;
  const dy = sp.dy * dispScale;

  // Enters from left (-dx) -> locks (0) -> sweeps out right (+dx)
  const x = useTransform(progress, [0.06, 0.27, 0.75, 0.94], [-dx, 0, 0, noExit ? 0 : dx]);
  const y = useTransform(progress, [0.06, 0.27, 0.75, 0.94], [-dy, 0, 0, noExit ? 0 : dy]);
  const opacity = useTransform(
    progress,
    [0.06, 0.14, 0.26, 0.3, 0.72, 0.76, 0.88, 0.94],
    [0, 1, 0.9, 0, 0, noExit ? 0 : 0.9, noExit ? 0 : 1, 0]
  );

  return (
    <motion.span
      style={{
        left: `${sp.startX}%`,
        top: `${sp.startY}%`,
        x,
        y,
        opacity,
        width: `${sp.size}px`,
        height: `${sp.size}px`,
        backgroundColor: sp.amber ? '#FFB000' : '#F3EAD8',
      }}
      className="pointer-events-none absolute z-30"
      aria-hidden="true"
    />
  );
}

function useMobileScale(): number {
  const [scale, setScale] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 0.5 : 1
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setScale(mq.matches ? 0.5 : 1);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return scale;
}

function PrebakedShard({
  shard,
  progress,
  dispScale,
  noExit,
  snapshotHtml,
  amberFrame,
}: {
  shard: GlassShardDef;
  progress: MotionValue<number>;
  dispScale: number;
  noExit: boolean;
  snapshotHtml: string;
  amberFrame: boolean;
}) {
  const s = shard.stagger;
  const dx = shard.dx * dispScale;
  const dy = shard.dy * dispScale;

  // Sweep direction: enters from LEFT (-dx, -rot) -> locks at center (0, 0) -> shatters RIGHT (+dx, +rot)
  const endX = noExit ? 0 : dx;
  const endY = noExit ? 0 : dy;
  const endRot = noExit ? 0 : shard.rot;
  const endScale = noExit ? 1 : shard.scale;
  const endOpacity = noExit ? 1 : 0;

  const x = useTransform(progress, [0.06 + s, 0.27 + s, 0.75 - s, 0.94 - s], [-dx, 0, 0, endX]);
  const y = useTransform(progress, [0.06 + s, 0.27 + s, 0.75 - s, 0.94 - s], [-dy, 0, 0, endY]);
  const rotate = useTransform(
    progress,
    [0.06 + s, 0.27 + s, 0.75 - s, 0.94 - s],
    [-shard.rot, 0, 0, endRot]
  );
  const scale = useTransform(
    progress,
    [0.06 + s, 0.27 + s, 0.75 - s, 0.94 - s],
    [shard.scale, 1, 1, endScale]
  );
  const opacity = useTransform(
    progress,
    [0.05 + s, 0.14 + s, 0.86 - s, 0.95 - s],
    [0, 1, 1, endOpacity]
  );

  // Subtle matte glass edge rim (zero neon, zero yellow lines)
  const rimOpacity = useTransform(
    progress,
    [0.06 + s, 0.16 + s, 0.26 + s, 0.29, 0.73, 0.77 - s, 0.86 - s, 0.94 - s],
    [0, 0.45, 0.3, 0, 0, noExit ? 0 : 0.3, noExit ? 0 : 0.45, 0]
  );

  const clipPoly = `polygon(${shard.points.map(([px, py]) => `${px}% ${py}%`).join(', ')})`;
  const svgPoints = shard.points.map(([px, py]) => `${px},${py}`).join(' ');

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity, willChange: 'transform, opacity' }}
      className="pointer-events-none absolute inset-0 select-none"
      aria-hidden="true"
    >
      <div
        className={`h-full w-full overflow-hidden border-2 bg-[var(--c60-panel)] ${
          amberFrame ? 'border-[var(--c10)]' : 'border-[var(--c30-strong)]'
        }`}
        style={{ clipPath: clipPoly }}
        dangerouslySetInnerHTML={{ __html: snapshotHtml }}
      />
      <motion.svg
        style={{ opacity: rimOpacity }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <polygon
          points={svgPoints}
          fill="none"
          stroke="rgba(243, 234, 216, 0.32)"
          strokeWidth="0.55"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
    </motion.div>
  );
}

interface CyberSectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  noExitShatter?: boolean;
  amberFrame?: boolean;
}

/**
 * Crisp Matte 8-Bit Sideways Pre-Baked Fractal Glass-Shatter Section:
 * - Left shards sweep in from the LEFT, right shards sweep in from the RIGHT
 * - Zero neon blur, zero yellow cross-lines, silky hydraulic spring physics
 */
export function CyberSection({
  id,
  children,
  className = '',
  noExitShatter = false,
  amberFrame = false,
}: CyberSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dispScale = useMobileScale();

  const [snapshotHtml, setSnapshotHtml] = useState('');
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    let timer: number | undefined;
    const capture = () => {
      const cleaned = el.innerHTML.replace(/\sid="[^"]*"/g, '');
      setSnapshotHtml(cleaned);
    };

    capture();

    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(capture, 90);
    });
    observer.observe(el, { childList: true, subtree: true, characterData: true });

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Silky hydraulic spring physics
  const p = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.95,
  });

  useMotionValueEvent(p, 'change', (val) => {
    const isNowLocked = val >= 0.295 && (noExitShatter || val <= 0.725);
    setLocked((prev) => (prev === isNowLocked ? prev : isNowLocked));
  });

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative z-10 mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 ${className}`}
    >
      <div className="relative">
        {/* Crisp Flat 8-Bit Pixel Flecks Scattering Sideways */}
        {PIXEL_FLECKS.map((sp) => (
          <PixelFleck
            key={sp.id}
            sp={sp}
            progress={p}
            dispScale={dispScale}
            noExit={noExitShatter}
          />
        ))}

        {/* Live Interactive Section Content */}
        <div
          ref={contentRef}
          className={`relative z-10 border-2 bg-[var(--c60-panel)] transition-opacity duration-100 ${
            amberFrame ? 'border-[var(--c10)]' : 'border-[var(--c30-strong)]'
          } ${locked ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          {children}
        </div>

        {/* 12 Pre-Baked Sideways Glass Shards */}
        {snapshotHtml && (
          <div
            className={`pointer-events-none absolute inset-0 z-20 ${
              locked ? 'invisible' : 'visible'
            }`}
            aria-hidden="true"
          >
            {FRACTAL_SHARDS.map((shard) => (
              <PrebakedShard
                key={shard.id}
                shard={shard}
                progress={p}
                dispScale={dispScale}
                noExit={noExitShatter}
                snapshotHtml={snapshotHtml}
                amberFrame={amberFrame}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface CyberRevealProps {
  open: boolean;
  children: ReactNode;
}

export function CyberExpand({ open, children }: CyberRevealProps) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
