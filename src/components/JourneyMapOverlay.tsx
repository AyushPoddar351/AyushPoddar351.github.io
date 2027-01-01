import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { DESTINATIONS } from '../data/portfolio';
import type { DestinationId } from '../types/journey';

interface JourneyMapOverlayProps {
  open: boolean;
  activeDestination: DestinationId;
  visited: Set<DestinationId>;
  onSelect: (id: DestinationId) => void;
  onClose: () => void;
}

export function JourneyMapOverlay({
  open,
  activeDestination,
  visited,
  onSelect,
  onClose,
}: JourneyMapOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Journey Map"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(2, 6, 15, 0.88)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={onClose}
        >
          <motion.div
            className="panel custom-scroll"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 940,
              maxHeight: '88dvh',
              overflowY: 'auto',
              padding: 24,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 16,
                marginBottom: 18,
              }}
            >
              <div>
                <div className="mono-label">Navigation Constellation</div>
                <h2 className="display-title" style={{ fontSize: '1.5rem', marginTop: 4 }}>
                  Jump to any destination
                </h2>
                <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {visited.size} of {DESTINATIONS.length} destinations explored · Keyboard shortcuts: keys 1–7, arrows, Esc
                </p>
              </div>
              <button type="button" className="btn-ghost" onClick={onClose} aria-label="Close journey map">
                <X size={15} />
              </button>
            </div>

            {/* Interactive SVG constellation map */}
            <div
              className="hide-sm"
              style={{
                position: 'relative',
                height: 220,
                borderRadius: 12,
                border: '1px solid rgba(56, 189, 248, 0.14)',
                background:
                  'radial-gradient(circle at 50% 50%, rgba(14, 42, 71, 0.38), rgba(3, 8, 19, 0.9))',
                marginBottom: 18,
                overflow: 'hidden',
              }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                aria-hidden="true"
              >
                <polyline
                  fill="none"
                  stroke="rgba(34, 211, 238, 0.32)"
                  strokeWidth="0.45"
                  points={DESTINATIONS.map((d) => `${d.mapPos.x},${d.mapPos.y}`).join(' ')}
                />
              </svg>
              {DESTINATIONS.map((d) => {
                const isActive = d.id === activeDestination;
                const isVisited = visited.has(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      onSelect(d.id);
                      onClose();
                    }}
                    style={{
                      position: 'absolute',
                      left: `${d.mapPos.x}%`,
                      top: `${d.mapPos.y}%`,
                      transform: 'translate(-50%, -50%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 5,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 4,
                    }}
                  >
                    <span
                      style={{
                        width: isActive ? 22 : 16,
                        height: isActive ? 22 : 16,
                        borderRadius: '50%',
                        background: isActive ? '#22d3ee' : isVisited ? '#14b8a6' : '#0b1930',
                        border: `2px solid ${isActive ? '#ecfeff' : isVisited ? '#67e8f9' : 'rgba(148,163,184,0.5)'}`,
                        boxShadow: isActive ? '0 0 18px rgba(34,211,238,0.85)' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {isVisited && !isActive && <Check size={9} color="#02101a" strokeWidth={3} />}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.62rem',
                        color: isActive ? '#a5f3fc' : '#cbd5e1',
                        whiteSpace: 'nowrap',
                        background: 'rgba(3, 7, 18, 0.85)',
                        padding: '2px 6px',
                        borderRadius: 4,
                        border: '1px solid rgba(56,189,248,0.18)',
                      }}
                    >
                      {d.code} · {d.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Clean grid fallback / quick cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 10,
              }}
            >
              {DESTINATIONS.map((d) => {
                const isActive = d.id === activeDestination;
                const isVisited = visited.has(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      onSelect(d.id);
                      onClose();
                    }}
                    className="panel-subtle"
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      cursor: 'pointer',
                      borderColor: isActive ? 'var(--border-active)' : undefined,
                      background: isActive ? 'rgba(34, 211, 238, 0.1)' : undefined,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 4,
                      }}
                    >
                      <span className="mono-label" style={{ fontSize: '0.64rem' }}>
                        {d.code}
                      </span>
                      {isActive ? (
                        <span className="chip chip-cyan" style={{ fontSize: '0.6rem', padding: '1px 7px' }}>
                          Current
                        </span>
                      ) : isVisited ? (
                        <span className="chip chip-teal" style={{ fontSize: '0.6rem', padding: '1px 7px' }}>
                          Explored
                        </span>
                      ) : null}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem' }}>
                      {d.label}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {d.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
