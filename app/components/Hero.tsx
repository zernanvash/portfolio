import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  PixelArrow,
  PixelBarcode,
  PixelComputer,
  PixelCyberSkyline,
  PixelShield,
  PixelSignal,
  PixelStar,
  PixelTrophy,
} from './PixelArt';

interface HeroProps {
  onOpenPalette: () => void;
}

const STAT_BARS = [
  { label: 'BACKEND', blocks: 9 },
  { label: 'GAME AI', blocks: 8 },
  { label: 'SEC/CTF', blocks: 8 },
];

export function Hero({ onOpenPalette }: HeroProps) {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="dataslate-shell dataslate-crosshair"
      >
        {/* Compact Top Classification Rail */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--c30-strong)] bg-[var(--c60-deep)] px-4 py-2 text-xs">
          <div className="flex items-center gap-2">
            <PixelSignal className="h-3.5 w-4" />
            <span className="font-pixel text-[var(--c10)]">
              DATASLATE://{PROFILE.handle.toUpperCase()}
            </span>
          </div>
          <div className="hidden text-[var(--c30-soft)] md:block">
            {PROFILE.coords} · {PROFILE.location.toUpperCase()}
          </div>
          <div className="flex items-center gap-2">
            <span className="anim-blink inline-block h-2 w-2 bg-[var(--c10)]" />
            <span className="font-pixel text-[var(--c30)]">PUBLIC CREDENTIALS</span>
          </div>
        </div>

        {/* Main Compact Split */}
        <div className="grid border-b-2 border-[var(--c30-strong)] lg:grid-cols-12">
          {/* Left: Title + Punchy Hook */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-8 lg:border-r-2 lg:border-[var(--c30-strong)]">
            <div>
              <div className="font-pixel text-xs tracking-widest text-[var(--c10)]">
                [00.1] {PROFILE.degree.toUpperCase()} · {PROFILE.scholarship.toUpperCase()}
              </div>

              <h1 className="font-pixel-title mt-3 text-2xl leading-[1.3] text-[var(--c30)] sm:text-4xl">
                <span className="pixel-title-bar">ZERNAN</span>{' '}
                <span className="text-[var(--c10)]">VASH</span>
              </h1>

              <p className="mt-4 border-l-4 border-[var(--c10)] bg-[var(--c60-deep)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--c30)] sm:text-base">
                Backend engineering, game AI, blockchain systems &amp; cybersecurity CTFs —{' '}
                <span className="text-[var(--c30-soft)]">{PROFILE.school}.</span>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="font-pixel chamfer-tr inline-flex items-center gap-2 bg-[var(--c10)] px-4 py-2 text-xs font-bold text-[var(--c60)] transition-colors hover:bg-[var(--c30)] sm:text-sm"
              >
                <span>▶</span>
                BUILDS (7)
              </a>
              <a
                href="#menace-lab"
                className="font-pixel inline-flex items-center gap-1.5 border-2 border-[var(--c30)] bg-[var(--c60-deep)] px-4 py-1.5 text-xs font-bold text-[var(--c30)] transition-colors hover:border-[var(--c10)] hover:text-[var(--c10)] sm:text-sm"
              >
                <PixelArrow className="anim-arrow h-2.5 w-2.5" />
                MENACE LAB
              </a>
              <button
                type="button"
                onClick={onOpenPalette}
                className="font-pixel inline-flex items-center gap-1.5 border-2 border-[var(--c30-line)] bg-[var(--c60-deep)] px-3.5 py-1.5 text-xs font-bold text-[var(--c30-soft)] transition-colors hover:border-[var(--c10)] hover:text-[var(--c10)] sm:text-sm"
              >
                SHELL [⌘K]
              </button>
            </div>
          </div>

          {/* Right: Compact Skyline + Pixel Node */}
          <div className="well-grid flex flex-col justify-between lg:col-span-4">
            <PixelCyberSkyline className="h-16 w-full border-b border-[var(--c30-line)]" />

            <div className="flex items-center gap-3.5 p-4">
              <div className="anim-bob shrink-0 border border-[var(--c30-line)] bg-[var(--c60-panel)] p-1.5">
                <PixelComputer className="h-14 w-14" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                {STAT_BARS.map((bar) => (
                  <div key={bar.label} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-pixel text-[var(--c30)]">{bar.label}</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 10 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="inline-block h-1.5 w-1.5"
                          style={{
                            backgroundColor:
                              idx < bar.blocks ? 'var(--c10)' : 'rgba(243, 234, 216, 0.16)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <div className="pt-1">
                  <PixelBarcode className="h-3.5 w-24" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-[var(--c30-line)] border-t border-[var(--c30-line)] bg-[var(--c60-deep)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-pixel flex items-center justify-center gap-1 py-2 text-xs text-[var(--c30)] hover:bg-[var(--c10-soft)] hover:text-[var(--c10)]"
              >
                GITHUB <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-pixel flex items-center justify-center gap-1 py-2 text-xs text-[var(--c30)] hover:bg-[var(--c10-soft)] hover:text-[var(--c10)]"
              >
                LINKEDIN <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact 3-Column Credential Hooks */}
        <div className="grid divide-y divide-[var(--c30-line)] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex items-center gap-3 px-4 py-3">
            <PixelTrophy className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="font-pixel truncate text-xs text-[var(--c10)]">1ST · HACK THE CHAIN 25.2</div>
              <div className="truncate text-xs text-[var(--c30-soft)]">24h Blockchain Champion</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3">
            <PixelShield className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="font-pixel truncate text-xs text-[var(--c30)]">3RD · DICT HACKFORGOV 4</div>
              <div className="truncate text-xs text-[var(--c30-soft)]">Region 1 Cybersecurity CTF</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3">
            <PixelStar className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="font-pixel truncate text-xs text-[var(--c30)]">DOST-SEI MERIT SCHOLAR</div>
              <div className="truncate text-xs text-[var(--c30-soft)]">Academic Excellence · UdD</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
