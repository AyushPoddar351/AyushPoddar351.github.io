import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award, FileText, Github, Info } from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolio';

interface ResearchViewProps {
  onNext: () => void;
}

const GRAPH_POSITIONS = [
  { id: 'amise-multi-agent', x: 50, y: 34 },
  { id: 'cises-distributed-ai', x: 20, y: 60 },
  { id: 'cvmi-signature', x: 79, y: 58 },
  { id: 'iarjset-signature-survey', x: 50, y: 80 },
];

export function ResearchView({ onNext }: ResearchViewProps) {
  const [selectedId, setSelectedId] = useState(PUBLICATIONS[0].id);
  const selected = PUBLICATIONS.find((p) => p.id === selectedId) ?? PUBLICATIONS[0];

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
          <div className="mono-label">Destination 05 · Research Zone</div>
          <h2 className="display-title" style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.4rem)', marginTop: 4 }}>
            Publications &amp; Academic Work
          </h2>
          <p style={{ margin: '5px 0 0', color: 'var(--text-secondary)', fontSize: '0.91rem' }}>
            Explore my research papers across multi-agent orchestration, distributed AI, and image-processing verification.
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={onNext}>
          Next: Robotics &amp; Future <ArrowRight size={14} />
        </button>
      </div>

      <div className="two-col-grid">
        {/* Interactive Knowledge Graph */}
        <div className="panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="mono-label" style={{ fontSize: '0.64rem' }}>
            Research Knowledge Graph
          </div>

          <div
            style={{
              position: 'relative',
              height: 270,
              borderRadius: 12,
              border: '1px solid rgba(56, 189, 248, 0.14)',
              background: 'radial-gradient(circle at 50% 42%, rgba(20, 48, 79, 0.34), rgba(3, 8, 19, 0.88))',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              aria-hidden="true"
            >
              <line x1="50" y1="34" x2="20" y2="60" stroke="rgba(34,211,238,0.28)" strokeWidth="0.5" />
              <line x1="50" y1="34" x2="79" y2="58" stroke="rgba(251,191,36,0.24)" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
              <line x1="79" y1="58" x2="50" y2="80" stroke="rgba(20,184,166,0.34)" strokeWidth="0.5" />
              <line x1="20" y1="60" x2="50" y2="80" stroke="rgba(56,189,248,0.2)" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
            </svg>

            {GRAPH_POSITIONS.map((pos) => {
              const pub = PUBLICATIONS.find((p) => p.id === pos.id)!;
              const isSelected = pub.id === selected.id;
              const isAward = Boolean(pub.award);
              return (
                <button
                  key={pub.id}
                  type="button"
                  onClick={() => setSelectedId(pub.id)}
                  style={{
                    position: 'absolute',
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                    padding: '6px 10px',
                    borderRadius: 10,
                    cursor: 'pointer',
                    background: isSelected
                      ? isAward
                        ? 'rgba(251, 191, 36, 0.2)'
                        : 'rgba(34, 211, 238, 0.18)'
                      : 'rgba(6, 14, 30, 0.9)',
                    border: `1px solid ${
                      isSelected
                        ? isAward
                          ? 'rgba(251,191,36,0.85)'
                          : 'rgba(34,211,238,0.85)'
                        : isAward
                        ? 'rgba(251,191,36,0.4)'
                        : 'rgba(56,189,248,0.28)'
                    }`,
                    color: '#f1f5f9',
                    fontSize: '0.68rem',
                    fontFamily: 'var(--font-mono)',
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    boxShadow: isSelected ? '0 0 20px rgba(34,211,238,0.28)' : 'none',
                  }}
                >
                  {isAward && <Award size={12} color="#fbbf24" aria-hidden="true" />}
                  {pub.venue}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {PUBLICATIONS.map((pub) => {
              const active = pub.id === selected.id;
              return (
                <button
                  key={pub.id}
                  type="button"
                  onClick={() => setSelectedId(pub.id)}
                  style={{
                    textAlign: 'left',
                    padding: '9px 12px',
                    borderRadius: 10,
                    cursor: 'pointer',
                    border: `1px solid ${
                      active ? (pub.award ? 'rgba(251,191,36,0.55)' : 'rgba(34,211,238,0.55)') : 'rgba(148,163,184,0.14)'
                    }`,
                    background: active ? 'rgba(34,211,238,0.08)' : 'rgba(4,10,22,0.45)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: active ? '#f8fafc' : '#cbd5e1', fontWeight: 500 }}>
                    {pub.title}
                  </span>
                  <span className="mono-label" style={{ fontSize: '0.6rem', flexShrink: 0, color: pub.award ? '#fcd34d' : '#94a3b8' }}>
                    {pub.venue}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Paper Dossier */}
        <AnimatePresence mode="wait">
          <motion.article
            key={selected.id}
            className="panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span className="mono-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <FileText size={14} aria-hidden="true" /> {selected.venue} · {selected.year}
              </span>
              {selected.award && (
                <span className="chip chip-amber">
                  <Award size={12} aria-hidden="true" /> {selected.award}
                </span>
              )}
            </div>

            <h3 className="display-title" style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.7rem)', lineHeight: 1.24 }}>
              {selected.title}
            </h3>

            <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.7 }}>
              {selected.summary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {selected.topics.map((t) => (
                <span key={t} className="chip chip-teal">{t}</span>
              ))}
            </div>

            {selected.githubUrl && (
              <div>
                <a className="btn-primary" href={selected.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={15} aria-hidden="true" /> View Repository <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            )}

            {selected.verificationNote && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '9px 12px',
                  borderRadius: 9,
                  background: 'rgba(15, 29, 54, 0.6)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <Info size={14} style={{ flexShrink: 0, color: '#fbbf24' }} aria-hidden="true" />
                <span>{selected.verificationNote}</span>
              </div>
            )}
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
