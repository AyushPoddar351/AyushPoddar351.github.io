import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, GraduationCap, Layers } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  ENGINEERING_APPROACH,
  FOUNDATION_CLUSTERS,
} from '../data/portfolio';

interface FoundationsViewProps {
  onNext: () => void;
}

export function FoundationsView({ onNext }: FoundationsViewProps) {
  const [selectedId, setSelectedId] = useState(FOUNDATION_CLUSTERS[0].id);
  const [showCerts, setShowCerts] = useState(false);

  const selected =
    FOUNDATION_CLUSTERS.find((c) => c.id === selectedId) ?? FOUNDATION_CLUSTERS[0];

  return (
    <div
      className="stage-interactive dest-scroll custom-scroll"
      style={{ maxWidth: 1120, width: '100%', margin: '0 auto' }}
    >
      <div style={{ marginBottom: 16 }}>
        <div className="mono-label">Destination 02 · Foundations</div>
        <h2 className="display-title" style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.5rem)', marginTop: 4 }}>
          Where systems thinking starts
        </h2>
        <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.93rem', maxWidth: 680 }}>
          Select a knowledge cluster to inspect the technical stack, engineering layer, and foundations behind my work.
        </p>
      </div>

      <div className="two-col-grid">
        {/* Left column: Education + Engineering Approach */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="panel" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <GraduationCap size={16} color="#22d3ee" aria-hidden="true" />
              <span className="mono-label" style={{ fontSize: '0.66rem' }}>Education</span>
            </div>
            <h3 className="display-title" style={{ fontSize: '1.14rem', lineHeight: 1.3 }}>
              {EDUCATION.degree}
            </h3>
            <div style={{ color: '#bae6fd', fontSize: '0.9rem', marginTop: 6 }}>
              {EDUCATION.institution}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
              <span className="chip chip-cyan">{EDUCATION.period}</span>
              <span className="chip chip-teal">{EDUCATION.score}</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 8,
                marginTop: 14,
                paddingTop: 12,
                borderTop: '1px solid rgba(148, 163, 184, 0.14)',
              }}
            >
              {EDUCATION.prior.map((p) => (
                <div key={p.level} style={{ fontSize: '0.78rem' }}>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{p.level}</div>
                  <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{p.school}</div>
                  <div className="mono-label" style={{ fontSize: '0.62rem', color: '#94a3b8', marginTop: 2 }}>
                    {p.period} · {p.score}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel" style={{ padding: 18 }}>
            <div className="mono-label" style={{ fontSize: '0.66rem', marginBottom: 10 }}>
              Problem-Solving Approach
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ENGINEERING_APPROACH.map((a) => (
                <div key={a.step} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span className="chip chip-cyan" style={{ flexShrink: 0 }}>{a.step}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.93rem' }}>
                      {a.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: 2 }}>
                      {a.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Interactive Knowledge Clusters */}
        <div className="panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span className="mono-label" style={{ fontSize: '0.66rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Layers size={14} aria-hidden="true" /> Knowledge Clusters
            </span>
            <span className="mono-label" style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>
              Click node to focus
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="tablist" aria-label="Technical clusters">
            {FOUNDATION_CLUSTERS.map((c) => {
              const active = c.id === selected.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(c.id)}
                  style={{
                    padding: '8px 13px',
                    borderRadius: 10,
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    cursor: 'pointer',
                    border: `1px solid ${active ? c.accent : 'rgba(148,163,184,0.2)'}`,
                    background: active ? 'rgba(34, 211, 238, 0.14)' : 'rgba(15, 29, 54, 0.55)',
                    color: active ? '#ecfeff' : '#cbd5e1',
                    transition: 'all 180ms ease',
                  }}
                >
                  {c.title}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              style={{
                padding: 16,
                borderRadius: 12,
                background: 'rgba(4, 11, 24, 0.72)',
                border: `1px solid ${selected.accent}55`,
              }}
            >
              <div className="mono-label" style={{ fontSize: '0.62rem', color: selected.accent }}>
                {selected.category}
              </div>
              <h3 className="display-title" style={{ fontSize: '1.25rem', marginTop: 4 }}>
                {selected.title}
              </h3>
              <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '8px 0 12px' }}>
                {selected.summary}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {selected.items.map((item) => (
                  <span key={item} className="chip chip-cyan">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.14)', paddingTop: 12 }}>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setShowCerts((v) => !v)}
              aria-expanded={showCerts}
              style={{ width: '100%', justifyContent: 'space-between' }}
            >
              <span>Certifications &amp; Workshops ({CERTIFICATIONS.length})</span>
              <span className="mono-label" style={{ fontSize: '0.62rem' }}>{showCerts ? 'Hide' : 'Inspect'}</span>
            </button>
            <AnimatePresence>
              {showCerts && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{
                    overflow: 'hidden',
                    margin: '10px 0 0',
                    paddingLeft: 18,
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                  }}
                >
                  {CERTIFICATIONS.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto' }}>
            <button type="button" className="btn-primary" onClick={onNext}>
              Enter Projects Laboratory <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
