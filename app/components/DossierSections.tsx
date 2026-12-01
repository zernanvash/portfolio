import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { AWARDS, CAPABILITIES, EVENTS, PROFILE, SKILL_GROUPS } from '../data/portfolio';
import {
  PixelBarcode,
  PixelCpu,
  PixelFloppy,
  PixelGamepad,
  PixelShield,
  PixelStar,
  PixelTrophy,
} from './PixelArt';
import { CyberExpand, CyberSection } from './CyberMotion';

export function AboutSection() {
  const [openBio, setOpenBio] = useState(false);
  const capIcons = [PixelCpu, PixelGamepad, PixelStar, PixelShield];

  return (
    <CyberSection id="about">
      <div>
        {/* Compact Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--c30-strong)] bg-[var(--c60-deep)] px-4 py-3 sm:px-5">
          <div>
            <div className="font-pixel text-[11px] tracking-widest text-[var(--c10)]">
              [01.0] SECTOR_PROFILE // CORE DISCIPLINES
            </div>
            <h2 className="font-pixel-title mt-1 text-base text-[var(--c30)] sm:text-xl">
              FOCUS &amp; CREDENTIALS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOpenBio((v) => !v)}
            aria-expanded={openBio}
            className="font-pixel border border-[var(--c10)] bg-[var(--c10-soft)] px-3 py-1 text-xs text-[var(--c10)] transition-colors hover:bg-[var(--c10)] hover:text-[var(--c60)]"
          >
            {openBio ? '[-] HIDE BIO' : '[+] FULL BIO & MANIFEST'}
          </button>
        </div>

        {/* Compact 4-Column Discipline Hooks */}
        <div className="grid gap-px bg-[var(--c30-line)] sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = capIcons[idx % capIcons.length];
            return (
              <div
                key={cap.num}
                className="bg-[var(--c60-panel)] p-4 transition-colors hover:bg-[#1e1b14]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-xs text-[var(--c10)]">[01.{cap.num}]</span>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-pixel mt-2 text-sm font-bold text-[var(--c30)]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--c30-soft)]">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Expandable Full Bio + Manifest */}
        <CyberExpand open={openBio}>
          <div className="grid border-t-2 border-[var(--c30-strong)] lg:grid-cols-12">
            <div className="space-y-3 bg-[var(--c60-deep)] p-5 text-sm leading-relaxed text-[var(--c30)] lg:col-span-7 lg:border-r-2 lg:border-[var(--c30-line)] sm:text-[15px]">
              <p>
                I&apos;m a Computer Science student at{' '}
                <strong className="text-[var(--c10)]">Universidad de Dagupan</strong> and a{' '}
                <strong className="text-[var(--c10)]">DOST-SEI Merit Scholar</strong> specializing in
                backend engineering, game logic, and software design.
              </p>
              <p className="text-[var(--c30-soft)]">
                Whether shipping a Go + Solidity API under 24-hour hackathon constraints, tuning a
                reinforcement-learning AI, building C++ numerical solvers, or competing in regional
                and global CTFs — I focus on clean architecture and verifiable credentials.
              </p>
            </div>

            <div className="well-grid p-5 lg:col-span-5">
              <div className="font-pixel mb-3 text-xs text-[var(--c10)]">CREDENTIAL_MANIFEST</div>
              <dl className="space-y-2 text-xs">
                {[
                  ['PROGRAM', 'BS Computer Science', false],
                  ['SCHOOL', 'Universidad de Dagupan', false],
                  ['SCHOLAR', 'DOST-SEI Merit Scholar', true],
                  ['LOCATION', 'Dagupan City, PH', false],
                ].map(([k, v, hi]) => (
                  <div
                    key={String(k)}
                    className="flex justify-between gap-4 border-b border-[var(--c30-line)] pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-pixel text-[var(--c30-soft)]">{String(k)}</dt>
                    <dd
                      className="text-right font-semibold"
                      style={{ color: hi ? 'var(--c10)' : 'var(--c30)' }}
                    >
                      {String(v)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </CyberExpand>
      </div>
    </CyberSection>
  );
}

export function SkillsAndCredentialsSection() {
  const [recordTab, setRecordTab] = useState<'awards' | 'events'>('awards');

  return (
    <>
      {/* [04.0] Compact Technical Matrix */}
      <CyberSection id="skills">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--c30-strong)] bg-[var(--c60-deep)] px-4 py-3 sm:px-5">
            <div>
              <div className="font-pixel text-[11px] tracking-widest text-[var(--c10)]">
                [04.0] SECTOR_STACK // COMPACT INDEX
              </div>
              <h2 className="font-pixel-title mt-1 text-base text-[var(--c30)] sm:text-xl">
                TECHNICAL MATRIX
              </h2>
            </div>
            <span className="font-pixel text-xs text-[var(--c30-soft)]">6 DOMAINS</span>
          </div>

          <div className="divide-y divide-[var(--c30-line)]">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.category}
                className="flex flex-col gap-2.5 bg-[var(--c60-panel)] px-4 py-3 sm:flex-row sm:items-center sm:px-5"
              >
                <div className="font-pixel w-48 shrink-0 text-xs text-[var(--c10)] uppercase">
                  [04.{String(idx + 1).padStart(2, '0')}] {group.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-[var(--c30-line)] bg-[var(--c60-deep)] px-2.5 py-0.5 text-xs font-medium text-[var(--c30)] transition-colors hover:border-[var(--c10)] hover:text-[var(--c10)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CyberSection>

      {/* [05.0] Tabbed Honors & Field Log (Focus on One List at a Time) */}
      <CyberSection id="awards">
        <div>
          <div className="flex flex-col justify-between gap-3 border-b-2 border-[var(--c30-strong)] bg-[var(--c60-deep)] px-4 py-3 sm:flex-row sm:items-center sm:px-5">
            <div>
              <div className="font-pixel text-[11px] tracking-widest text-[var(--c10)]">
                [05.0] SECTOR_HONORS // VERIFIED RECORD
              </div>
              <h2 className="font-pixel-title mt-1 text-base text-[var(--c30)] sm:text-xl">
                AWARDS &amp; CTFs
              </h2>
            </div>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setRecordTab('awards')}
                className="font-pixel border px-3 py-1 text-xs font-bold transition-colors"
                style={{
                  borderColor: recordTab === 'awards' ? 'var(--c10)' : 'var(--c30-line)',
                  backgroundColor: recordTab === 'awards' ? 'var(--c10)' : 'var(--c60-panel)',
                  color: recordTab === 'awards' ? 'var(--c60)' : 'var(--c30)',
                }}
              >
                {recordTab === 'awards' && '▶ '}AWARDS ({AWARDS.length})
              </button>
              <button
                type="button"
                onClick={() => setRecordTab('events')}
                className="font-pixel border px-3 py-1 text-xs font-bold transition-colors"
                style={{
                  borderColor: recordTab === 'events' ? 'var(--c10)' : 'var(--c30-line)',
                  backgroundColor: recordTab === 'events' ? 'var(--c10)' : 'var(--c60-panel)',
                  color: recordTab === 'events' ? 'var(--c60)' : 'var(--c30)',
                }}
              >
                {recordTab === 'events' && '▶ '}CTFS &amp; EVENTS ({EVENTS.length})
              </button>
            </div>
          </div>

          {recordTab === 'awards' ? (
            <div className="divide-y divide-[var(--c30-line)]">
              {AWARDS.map((a) => (
                <div
                  key={a.title}
                  className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-[#1e1b14] sm:px-5"
                  style={{ backgroundColor: a.featured ? 'rgba(255, 176, 0, 0.06)' : undefined }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0">
                      {a.featured ? (
                        <PixelTrophy className="h-6 w-6" />
                      ) : a.rank === '03' ? (
                        <PixelShield className="h-6 w-6" />
                      ) : (
                        <PixelStar className="h-6 w-6" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="font-pixel text-sm text-[var(--c30)]">{a.title}</div>
                      {a.detail && (
                        <div className="truncate text-xs text-[var(--c30-soft)]">{a.detail}</div>
                      )}
                    </div>
                  </div>
                  <span className="font-pixel shrink-0 text-xs text-[var(--c10)]">[{a.year}]</span>
                </div>
              ))}
            </div>
          ) : (
            <div id="events" className="divide-y divide-[var(--c30-line)]">
              {EVENTS.map((ev) => (
                <div
                  key={ev.name}
                  className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#1e1b14] sm:px-5"
                >
                  <span className="font-pixel mt-0.5 shrink-0 border border-[var(--c10)] bg-[var(--c10-soft)] px-2 py-0.5 text-[10px] text-[var(--c10)]">
                    {ev.tag}
                  </span>
                  <div className="min-w-0">
                    <div className="font-pixel text-sm text-[var(--c30)]">{ev.name}</div>
                    <div className="text-xs text-[var(--c30-soft)]">{ev.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CyberSection>
    </>
  );
}

export function ContactSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [status, setStatus] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) {
      setStatus('ENTER A MESSAGE FIRST.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry — ${PROFILE.fullName}`);
    const body = encodeURIComponent(`${name.trim() ? `${name.trim()}\n\n` : ''}${msg.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('OPENING MAIL CLIENT...');
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <CyberSection id="contact" className="pb-14" noExitShatter amberFrame>
      <div>
        {/* Compact Direct Comms Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--c60-deep)] px-4 py-4 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="anim-bob shrink-0">
              <PixelFloppy className="h-7 w-7" />
            </div>
            <div>
              <div className="font-pixel text-[11px] tracking-widest text-[var(--c10)]">
                [06.0] SECTOR_COMMS // DIRECT CHANNEL
              </div>
              <div className="font-pixel mt-0.5 text-sm text-[var(--c30)] sm:text-base">
                {PROFILE.email}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="font-pixel inline-flex items-center gap-1.5 border border-[var(--c30)] bg-[var(--c60-panel)] px-3 py-1.5 text-xs text-[var(--c30)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--c10)]" />
              {copied ? 'COPIED!' : 'COPY EMAIL'}
              {copied ? <Check className="h-3.5 w-3.5 text-[var(--c10)]" /> : <Copy className="h-3 w-3 opacity-70" />}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel inline-flex items-center gap-1 border border-[var(--c30-line)] bg-[var(--c60-panel)] px-3 py-1.5 text-xs text-[var(--c30)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
            >
              GITHUB <ArrowUpRight className="h-3 w-3" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel inline-flex items-center gap-1 border border-[var(--c30-line)] bg-[var(--c60-panel)] px-3 py-1.5 text-xs text-[var(--c30)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
            >
              LINKEDIN <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setFormOpen((v) => !v)}
              aria-expanded={formOpen}
              className="font-pixel chamfer-tr bg-[var(--c10)] px-3.5 py-1.5 text-xs font-bold text-[var(--c60)] hover:bg-[var(--c30)]"
            >
              {formOpen ? '[-] HIDE FORM' : '[+] SEND NOTE'}
            </button>
          </div>
        </div>

        {/* Expandable Quick Message Form */}
        <CyberExpand open={formOpen}>
          <form
            onSubmit={handleSend}
            className="well-grid grid gap-3 border-t-2 border-[var(--c10)] p-5 sm:grid-cols-12"
          >
            <div className="sm:col-span-4">
              <label htmlFor="cf-name" className="font-pixel mb-1 block text-[11px] text-[var(--c10)]">
                SENDER_NAME
              </label>
              <input
                id="cf-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name or org"
                className="w-full border border-[var(--c30-line)] bg-[var(--c60-panel)] px-3 py-2 text-sm text-[var(--c30)] outline-none focus:border-[var(--c10)]"
              />
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="cf-msg" className="font-pixel mb-1 block text-[11px] text-[var(--c10)]">
                MESSAGE
              </label>
              <input
                id="cf-msg"
                type="text"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Write a brief message..."
                className="w-full border border-[var(--c30-line)] bg-[var(--c60-panel)] px-3 py-2 text-sm text-[var(--c30)] outline-none focus:border-[var(--c10)]"
              />
            </div>

            <div className="flex items-end sm:col-span-2">
              <button
                type="submit"
                className="font-pixel chamfer-tr w-full bg-[var(--c10)] py-2.5 text-xs font-bold text-[var(--c60)] hover:bg-[var(--c30)]"
              >
                ▶ SEND
              </button>
            </div>

            {status && (
              <div className="font-pixel text-xs text-[var(--c10)] sm:col-span-12">{status}</div>
            )}
          </form>
        </CyberExpand>

        {/* Compact Footer Rail */}
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-[var(--c30-line)] bg-[var(--c60-deep)] px-4 py-2.5 text-[11px] text-[var(--c30-soft)] sm:flex-row sm:px-5">
          <div className="flex items-center gap-3">
            <PixelBarcode className="h-3.5 w-20" />
            <span className="font-pixel">
              © {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()}
            </span>
          </div>
          <span>
            {PROFILE.degree} · {PROFILE.scholarship} · [⌘K SHELL]
          </span>
        </footer>
      </div>
    </CyberSection>
  );
}
