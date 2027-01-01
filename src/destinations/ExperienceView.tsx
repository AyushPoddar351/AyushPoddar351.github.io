import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Briefcase, Cpu, Layers } from 'lucide-react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { EXPERIENCES } from '../data/portfolio';

interface ExperienceViewProps {
  onNext: () => void;
}

const ACCENT_BORDER: Record<string, string> = {
  cyan: 'rgba(34, 211, 238, 0.65)',
  teal: 'rgba(20, 184, 166, 0.65)',
  blue: 'rgba(56, 189, 248, 0.65)',
  amber: 'rgba(251, 191, 36, 0.65)',
};

export function ExperienceView({ onNext }: ExperienceViewProps) {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const [selectedSubsystemId, setSelectedSubsystemId] = useState(
    EXPERIENCES[0].subsystems?.[0]?.id ?? '',
  );

  const active = EXPERIENCES.find((e) => e.id === selectedId) ?? EXPERIENCES[0];
  const activeSubsystem = active.subsystems?.find((s) => s.id === selectedSubsystemId) ?? active.subsystems?.[0];

  const handleSelectRole = (id: string) => {
    setSelectedId(id);
    const nextExp = EXPERIENCES.find((e) => e.id === id);
    setSelectedSubsystemId(nextExp?.subsystems?.[0]?.id ?? '');
  };

  return (
    <div
      className="stage-interactive dest-scroll custom-scroll"
      style={{ maxWidth: 1140, width: '100%', margin: '0 auto' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 16,
        }}
      >
        <div>
          <div className="mono-label">Destination 04 · Professional Experience</div>
          <h2 className="display-title" style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.4rem)', marginTop: 4 }}>
            Interconnected systems in production
          </h2>
          <p style={{ margin: '5px 0 0', color: 'var(--text-secondary)', fontSize: '0.91rem' }}>
            Explore my full-time role and internship at Wipro alongside prior applied NLP/vision work at Personifwy.
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={onNext}>
          Next: Research <ArrowRight size={14} />
        </button>
      </div>

      {/* Animated Timeline Switcher */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 12,
          marginBottom: 16,
        }}
        role="tablist"
        aria-label="Experience timeline"
      >
        {EXPERIENCES.map((exp, idx) => {
          const isSelected = exp.id === active.id;
          return (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectRole(exp.id)}
              className="panel-subtle"
              style={{
                textAlign: 'left',
                padding: '15px 18px',
                cursor: 'pointer',
                borderColor: isSelected ? 'rgba(34, 211, 238, 0.7)' : undefined,
                background: isSelected ? 'rgba(34, 211, 238, 0.12)' : 'rgba(7, 15, 32, 0.75)',
                transition: 'all 180ms ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="mono-label" style={{ fontSize: '0.62rem' }}>
                  {idx === 0 ? 'CURRENT · FULL-TIME' : idx === 1 ? 'INTERNSHIP · 2026' : 'PRIOR · 2023'}
                </span>
                <span className="chip" style={{ fontSize: '0.62rem' }}>{exp.period}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem', marginTop: 6 }}>
                {exp.company}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#bae6fd', marginTop: 2 }}>{exp.role}</div>
            </button>
          );
        })}
      </div>

      {/* Detailed Experience View */}
      <AnimatePresence mode="wait">
        <motion.article
          key={active.id}
          className="panel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24 }}
          style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Briefcase size={15} color="#22d3ee" aria-hidden="true" />
                <span className="mono-label" style={{ fontSize: '0.65rem' }}>
                  {active.period}{active.mode ? ` · ${active.mode}` : ''}
                </span>
              </div>
              <h3 className="display-title" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)', marginTop: 6 }}>
                {active.role} — {active.company}
              </h3>
              <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.91rem', maxWidth: 780 }}>
                {active.summary}
              </p>
            </div>
          </div>

          {active.diagram && <ArchitectureDiagram {...active.diagram} />}

          {/* Wipro MCP Interactive Subsystem Inspector */}
          {active.subsystems && activeSubsystem && (
            <div
              style={{
                borderRadius: 12,
                padding: 15,
                background: 'rgba(4, 11, 24, 0.65)',
                border: '1px solid rgba(34, 211, 238, 0.18)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <span className="mono-label" style={{ fontSize: '0.63rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={13} aria-hidden="true" /> Interactive Architecture Layers
                </span>
                <span className="mono-label" style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>
                  Select a subsystem
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 8 }}>
                {active.subsystems.map((sub) => {
                  const isSel = sub.id === activeSubsystem.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setSelectedSubsystemId(sub.id)}
                      style={{
                        textAlign: 'left',
                        padding: '10px 12px',
                        borderRadius: 9,
                        cursor: 'pointer',
                        background: isSel ? 'rgba(34, 211, 238, 0.12)' : 'rgba(9, 19, 38, 0.65)',
                        border: `1px solid ${isSel ? ACCENT_BORDER[sub.accent] : 'rgba(148,163,184,0.16)'}`,
                        transition: 'all 160ms ease',
                      }}
                    >
                      <div className="mono-label" style={{ fontSize: '0.58rem', color: isSel ? '#a5f3fc' : '#94a3b8' }}>
                        {sub.badge}
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.88rem', marginTop: 3 }}>
                        {sub.label}
                      </div>
                    </button>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSubsystem.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 9,
                    background: 'rgba(6, 15, 32, 0.78)',
                    borderLeft: `3px solid ${ACCENT_BORDER[activeSubsystem.accent]}`,
                  }}
                >
                  <p style={{ margin: '0 0 6px', fontSize: '0.86rem', color: '#e2e8f0', lineHeight: 1.55 }}>
                    {activeSubsystem.summary}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {activeSubsystem.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          <div>
            <div className="mono-label" style={{ fontSize: '0.62rem', marginBottom: 8, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Cpu size={13} aria-hidden="true" /> Key Contributions
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.65 }}>
              {active.highlights.map((h) => (
                <li key={h} style={{ marginBottom: 6 }}>{h}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {active.technologies.map((tech) => (
              <span key={tech} className="chip chip-cyan">{tech}</span>
            ))}
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
