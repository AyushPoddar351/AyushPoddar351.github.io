import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Briefcase, Cpu } from 'lucide-react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { EXPERIENCES } from '../data/portfolio';

interface ExperienceViewProps {
  onNext: () => void;
}

export function ExperienceView({ onNext }: ExperienceViewProps) {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const active = EXPERIENCES.find((e) => e.id === selectedId) ?? EXPERIENCES[0];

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
            Explore my internships across cloud-agnostic MCP servers, event-driven AWS agents, NLP, and computer vision.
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
              onClick={() => setSelectedId(exp.id)}
              className="panel-subtle"
              style={{
                textAlign: 'left',
                padding: '15px 18px',
                cursor: 'pointer',
                position: 'relative',
                borderColor: isSelected ? 'rgba(34, 211, 238, 0.7)' : undefined,
                background: isSelected ? 'rgba(34, 211, 238, 0.12)' : 'rgba(7, 15, 32, 0.75)',
                transition: 'all 180ms ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="mono-label" style={{ fontSize: '0.62rem' }}>
                  {idx === 0 ? 'CURRENT · 2026' : 'PRIOR · 2023'}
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
                  {active.period} · {active.mode}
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
