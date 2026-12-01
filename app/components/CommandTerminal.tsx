import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { AWARDS, PROFILE, PROJECTS } from '../data/portfolio';
import { PixelArrow } from './PixelArt';

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
  onJumpSection: (id: string) => void;
}

interface LogLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_CMDS = [
  { cmd: 'whoami', desc: 'Credentials & profile' },
  { cmd: 'ls quests', desc: 'List engineered builds' },
  { cmd: 'cat trophies', desc: 'Awards, CTF & scholarship' },
  { cmd: 'play menace', desc: 'Jump to MENACE arcade' },
  { cmd: 'skills', desc: 'View technical stack' },
  { cmd: 'contact', desc: 'Open comms terminal' },
];

export function CommandTerminal({ open, onClose, onJumpSection }: CommandTerminalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogLine[]>([
    {
      type: 'accent',
      text: `ZERNANVASH.DEV MAINFRAME SHELL // P1:${PROFILE.handle} — type "help" or pick a command.`,
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 40);
  }, [open]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    const append = (...lines: LogLine[]) =>
      setLogs((prev) => [...prev, { type: 'cmd', text: trimmed }, ...lines]);

    if (cmd === 'help' || cmd === '?') {
      append(
        { type: 'out', text: 'COMMANDS:' },
        { type: 'out', text: '  whoami       — Credentials, degree & scholarship' },
        { type: 'out', text: '  ls quests    — List software, backend & AI builds' },
        { type: 'out', text: '  cat trophies — List hackathon, CTF & academic honors' },
        { type: 'out', text: '  play menace  — Jump to playable MENACE RL arcade' },
        { type: 'out', text: '  about / skills / events / contact — Jump to stage' },
        { type: 'out', text: '  clear        — Clear screen' }
      );
    } else if (cmd === 'whoami') {
      append(
        { type: 'accent', text: `${PROFILE.fullName} (${PROFILE.handle})` },
        { type: 'out', text: `${PROFILE.degree} @ ${PROFILE.school} · ${PROFILE.scholarship}` },
        { type: 'out', text: `Location: ${PROFILE.location} (${PROFILE.coords})` },
        { type: 'out', text: `Contact: ${PROFILE.email}` }
      );
    } else if (cmd === 'ls quests' || cmd === 'ls projects' || cmd === 'projects' || cmd === 'quests') {
      append(
        ...PROJECTS.map((p) => ({
          type: 'out' as const,
          text: `[${p.num}] ${p.title} — ${p.subtitle}`,
        })),
        { type: 'accent', text: 'WARPING TO QUEST LOG...' }
      );
      setTimeout(() => {
        onClose();
        onJumpSection('projects');
      }, 300);
    } else if (cmd === 'cat trophies' || cmd === 'cat awards' || cmd === 'awards' || cmd === 'trophies') {
      append(
        ...AWARDS.map((a) => ({
          type: 'out' as const,
          text: `★ ${a.title} (${a.year})`,
        })),
        { type: 'accent', text: 'WARPING TO TROPHY ROOM...' }
      );
      setTimeout(() => {
        onClose();
        onJumpSection('awards');
      }, 300);
    } else if (cmd === 'play menace' || cmd === 'menace') {
      append({ type: 'accent', text: 'LOADING MENACE RL ARCADE...' });
      setTimeout(() => {
        onClose();
        onJumpSection('menace-lab');
      }, 220);
    } else if (['about', 'skills', 'events', 'contact'].includes(cmd)) {
      append({ type: 'accent', text: `WARPING TO #${cmd.toUpperCase()}...` });
      setTimeout(() => {
        onClose();
        onJumpSection(cmd);
      }, 200);
    } else if (cmd === 'clear') {
      setLogs([]);
    } else {
      append({
        type: 'out',
        text: `ERR: UNKNOWN COMMAND "${trimmed}". TYPE "help" FOR LIST.`,
      });
    }

    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-[10vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Mainframe Command Shell"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="dataslate-shell dataslate-crosshair w-full max-w-2xl overflow-hidden border-[var(--c10)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-2 border-[var(--c30-line)] px-4 py-3">
              <div className="font-pixel flex items-center gap-2 text-xs font-bold text-[var(--c10)]">
                <Terminal className="h-4 w-4" />
                MAINFRAME_SHELL // {PROFILE.handle}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shell"
                className="flex h-8 w-8 items-center justify-center border-2 border-[var(--c30-line)] bg-[var(--c60-deep)] text-[var(--c30)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Log Output */}
            <div className="max-h-60 space-y-1.5 overflow-y-auto bg-[var(--c60-deep)] p-4 text-sm">
              {logs.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color:
                      line.type === 'cmd' || line.type === 'accent' ? 'var(--c10)' : 'var(--c30)',
                  }}
                >
                  {line.type === 'cmd' ? `$ ${line.text}` : line.text}
                </div>
              ))}
              <div ref={logEndRef} />
            </div>

            {/* Command Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2.5 border-y-2 border-[var(--c30-line)] bg-[var(--c60-panel)] px-4 py-3"
            >
              <span className="font-pixel text-sm font-bold text-[var(--c10)]">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (help, whoami, ls quests, play menace)..."
                className="w-full bg-transparent text-sm text-[var(--c30)] outline-none placeholder:text-[var(--c30-soft)]/60"
              />
            </form>

            {/* Quick Commands */}
            <div className="grid grid-cols-1 gap-1.5 bg-[var(--c60-panel)] p-3 sm:grid-cols-2">
              {QUICK_CMDS.map((q) => (
                <button
                  key={q.cmd}
                  type="button"
                  onClick={() => runCommand(q.cmd)}
                  className="group flex items-center justify-between border border-[var(--c30-line)] bg-[var(--c60-deep)] px-3 py-2 text-left transition-colors hover:border-[var(--c10)]"
                >
                  <div>
                    <div className="font-pixel text-xs font-bold text-[var(--c30)] group-hover:text-[var(--c10)]">
                      {q.cmd}
                    </div>
                    <div className="text-xs text-[var(--c30-soft)]">{q.desc}</div>
                  </div>
                  <PixelArrow className="h-2.5 w-2.5 opacity-40 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
