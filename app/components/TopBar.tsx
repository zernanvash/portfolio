import { useEffect, useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PixelArrow, PixelSignal } from './PixelArt';

interface TopBarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'about', code: '01', label: 'PROFILE' },
  { id: 'projects', code: '02', label: 'BUILDS' },
  { id: 'menace-lab', code: '03', label: 'LAB' },
  { id: 'skills', code: '04', label: 'STACK' },
  { id: 'awards', code: '05', label: 'HONORS' },
  { id: 'contact', code: '06', label: 'COMMS' },
];

export function TopBar({ onOpenPalette }: TopBarProps) {
  const [clock, setClock] = useState('--:--:--');
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      try {
        const pht = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setClock(`${pht} PHT`);
      } catch {
        setClock(now.toTimeString().slice(0, 8));
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearInterval(id);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const jumpTo = (sectionId: string) => {
    setMobileOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--c30-strong)] bg-[#100f0cf2] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-stretch justify-between px-4 sm:px-6">
        {/* Left Identity Cell */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 py-3 pr-4 text-left focus:outline-none sm:border-r sm:border-[var(--c30-line)]"
        >
          <span className="font-pixel-title chamfer-tr flex h-9 w-9 items-center justify-center bg-[var(--c10)] text-xs font-bold text-[var(--c60)] transition-colors group-hover:bg-[var(--c30)]">
            ZV
          </span>
          <div className="leading-tight">
            <div className="font-pixel text-sm font-bold tracking-wider text-[var(--c30)] sm:text-base">
              {PROFILE.domain.toUpperCase()}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--c30-soft)]">
              <PixelSignal className="h-3 w-3.5" />
              <span className="text-[var(--c10)]">{PROFILE.handle}</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{clock}</span>
            </div>
          </div>
        </button>

        {/* Center Sector Nav */}
        <nav
          className="hidden items-stretch divide-x divide-[var(--c30-line)] lg:flex"
          aria-label="Dataslate sectors"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className="group font-pixel flex items-center gap-1.5 px-3.5 text-xs font-bold tracking-wider text-[var(--c30)] transition-colors hover:bg-[var(--c10-soft)] hover:text-[var(--c10)]"
            >
              <span className="text-[10px] text-[var(--c10)]">{item.code}.</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Telemetry + Shell */}
        <div className="flex items-center gap-2.5 py-2.5 pl-3 sm:border-l sm:border-[var(--c30-line)]">
          <div className="hidden text-right text-[10px] leading-tight sm:block">
            <div className="font-pixel text-[var(--c30-soft)]">DEPTH</div>
            <div className="font-pixel text-[var(--c10)]">
              {String(scrollPct).padStart(3, '0')}%
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            className="font-pixel chamfer-tr flex items-center gap-2 border-2 border-[var(--c10)] bg-[var(--c10-soft)] px-3 py-1.5 text-xs font-bold text-[var(--c10)] transition-colors hover:bg-[var(--c10)] hover:text-[var(--c60)]"
            title="Open Mainframe Shell (Ctrl+K)"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>SHELL</span>
            <span className="hidden text-[10px] opacity-80 sm:inline">[⌘K]</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border-2 border-[var(--c30-line)] bg-[var(--c60-panel)] text-[var(--c30)] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Amber Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-[var(--c60-deep)]">
        <div
          className="h-full bg-[var(--c10)] transition-[width] duration-100"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Mobile Sector Drawer */}
      {mobileOpen && (
        <div className="border-t-2 border-[var(--c10)] bg-[var(--c60-panel)] px-4 py-3 lg:hidden">
          <div className="font-pixel grid grid-cols-2 gap-2 text-xs">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="flex items-center gap-2 border border-[var(--c30-line)] bg-[var(--c60-deep)] px-3 py-2.5 text-left text-[var(--c30)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
              >
                <PixelArrow className="h-2.5 w-2.5" />
                <span>
                  {item.code}.{item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
