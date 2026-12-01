import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../data/portfolio';
import { PixelArrow, PixelCpu, PixelGamepad } from './PixelArt';
import { CyberExpand, CyberSection } from './CyberMotion';
import { MenaceGame } from './MenaceGame';

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'gamedev', label: 'GAME & AI' },
  { id: 'software', label: 'SOFTWARE' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [openId, setOpenId] = useState<string | null>(PROJECTS[0].id);

  const visible =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <CyberSection id="projects">
        <div>
          {/* Compact Header Rail */}
          <div className="flex flex-col justify-between gap-3 border-b-2 border-[var(--c30-strong)] bg-[var(--c60-deep)] px-4 py-3 sm:flex-row sm:items-center sm:px-5">
            <div>
              <div className="font-pixel text-[11px] tracking-widest text-[var(--c10)]">
                [02.0] SECTOR_BUILDS // CLICK ANY ROW TO EXPAND
              </div>
              <h2 className="font-pixel-title mt-1 text-base text-[var(--c30)] sm:text-xl">
                ENGINEERED SYSTEMS
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFilter(f.id);
                      setOpenId(null);
                    }}
                    className="font-pixel inline-flex items-center gap-1 border px-2.5 py-1 text-xs font-bold transition-colors"
                    style={{
                      borderColor: active ? 'var(--c10)' : 'var(--c30-line)',
                      backgroundColor: active ? 'var(--c10)' : 'var(--c60-panel)',
                      color: active ? 'var(--c60)' : 'var(--c30)',
                    }}
                  >
                    {active && <span>▶</span>}
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Accordion Rows */}
          <div className="divide-y divide-[var(--c30-line)]">
            {visible.map((project) => {
              const isOpen = openId === project.id;
              return (
                <div
                  key={project.id}
                  style={{
                    backgroundColor: isOpen ? '#1c1912' : 'var(--c60-panel)',
                  }}
                >
                  {/* Hook Row */}
                  <button
                    type="button"
                    onClick={() => toggle(project.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#1e1b14] sm:px-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0">
                        {project.category === 'gamedev' ? (
                          <PixelGamepad className="h-5 w-5" />
                        ) : (
                          <PixelCpu className="h-5 w-5" />
                        )}
                      </span>
                      <span className="font-pixel hidden shrink-0 text-xs text-[var(--c10)] sm:inline">
                        {project.num}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-pixel text-sm font-bold sm:text-base"
                            style={{ color: isOpen ? 'var(--c10)' : 'var(--c30)' }}
                          >
                            {project.title}
                          </span>
                          <span className="hidden text-xs text-[var(--c30-soft)] md:inline">
                            — {project.subtitle}
                          </span>
                        </div>
                        <div className="truncate text-xs text-[var(--c30-soft)] md:hidden">
                          {project.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className="font-pixel hidden px-2 py-0.5 text-[10px] sm:inline-block"
                        style={{
                          backgroundColor:
                            project.badgeTone === 'accent' ? 'var(--c10-soft)' : 'var(--c60-deep)',
                          color: project.badgeTone === 'accent' ? 'var(--c10)' : 'var(--c30-soft)',
                          border:
                            project.badgeTone === 'accent'
                              ? '1px solid var(--c10)'
                              : '1px solid var(--c30-line)',
                        }}
                      >
                        {project.badge}
                      </span>
                      <span className="font-pixel flex items-center gap-1 text-xs text-[var(--c10)]">
                        {isOpen ? '[-]' : '[+]'}
                      </span>
                    </div>
                  </button>

                  {/* Mechanically Expanded Dossier */}
                  <CyberExpand open={isOpen}>
                    <div className="border-t border-[var(--c30-line)] bg-[var(--c60-deep)] px-4 py-4 sm:px-6 sm:py-5">
                      <p className="text-sm leading-relaxed text-[var(--c30)] sm:text-[15px]">
                        {project.summary}
                      </p>

                      {project.metrics && (
                        <div className="mt-4 grid grid-cols-1 gap-px border border-[var(--c30-line)] bg-[var(--c30-line)] sm:grid-cols-3">
                          {project.metrics.map((m) => (
                            <div key={m.label} className="bg-[var(--c60-panel)] px-3 py-2">
                              <div className="font-pixel text-[10px] text-[var(--c10)] uppercase">
                                {m.label}
                              </div>
                              <div className="text-xs font-semibold text-[var(--c30)]">
                                {m.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--c30-soft)]">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <PixelArrow className="mt-1.5 h-2.5 w-2.5 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--c30-line)] pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[var(--c30-line)] bg-[var(--c60-panel)] px-2 py-0.5 text-xs text-[var(--c30)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {project.link && (
                          <a
                            href={project.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-pixel chamfer-tr inline-flex items-center gap-1.5 bg-[var(--c10)] px-3.5 py-1.5 text-xs font-bold text-[var(--c60)] hover:bg-[var(--c30)]"
                          >
                            ▶ {project.link.label.toUpperCase()}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </CyberExpand>
                </div>
              );
            })}
          </div>
        </div>
      </CyberSection>

      {/* Collapsible MENACE RL Lab */}
      <MenaceGame />
    </>
  );
}
