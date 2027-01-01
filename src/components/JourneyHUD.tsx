import { ArrowLeft, ArrowRight, Compass, LayoutList, Map as MapIcon } from 'lucide-react';
import { DESTINATIONS } from '../data/portfolio';
import type { DestinationId } from '../types/journey';

interface JourneyHUDProps {
  activeDestination: DestinationId;
  visited: Set<DestinationId>;
  onNavigate: (id: DestinationId) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenMap: () => void;
  onToggleDirectView: () => void;
  webglActive: boolean;
}

export function JourneyHUD({
  activeDestination,
  visited,
  onNavigate,
  onPrev,
  onNext,
  onOpenMap,
  onToggleDirectView,
  webglActive,
}: JourneyHUDProps) {
  const current = DESTINATIONS.find((d) => d.id === activeDestination) ?? DESTINATIONS[0];
  const progressPct = (current.index / (DESTINATIONS.length - 1)) * 100;

  return (
    <>
      <header className="hud-top" aria-label="Primary journey navigation">
        <button
          type="button"
          className="hud-brand"
          onClick={() => onNavigate('intro')}
          aria-label="Return to Introduction"
        >
          <span className="hud-brand-dot" aria-hidden="true" />
          <span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: '0.86rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
              }}
            >
              THE ENGINEERING JOURNEY
            </span>
            <span
              className="mono-label"
              style={{ fontSize: '0.62rem', color: 'var(--text-secondary)', letterSpacing: '0.12em' }}
            >
              {current.code} / 07 · {current.label}
            </span>
          </span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            className="chip hide-md"
            style={{ fontSize: '0.62rem', color: webglActive ? '#5eead4' : '#cbd5e1' }}
            title={webglActive ? 'Interactive 3D scene active' : '2D constellation fallback active'}
          >
            <Compass size={11} aria-hidden="true" />
            {webglActive ? '3D Spatial' : '2D Map Mode'}
          </span>

          <button type="button" className="btn-ghost" onClick={onOpenMap} aria-label="Open interactive journey map">
            <MapIcon size={14} aria-hidden="true" />
            <span className="hide-sm">Map</span>
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={onToggleDirectView}
            aria-label="Switch to conventional scrollable portfolio view"
          >
            <LayoutList size={14} aria-hidden="true" />
            <span className="hide-sm">Direct View</span>
          </button>
        </div>
      </header>

      <nav className="hud-bottom" aria-label="Journey destinations">
        <button
          type="button"
          className="btn-ghost"
          onClick={onPrev}
          disabled={current.index === 0}
          aria-label="Previous destination"
          style={{ opacity: current.index === 0 ? 0.35 : 1 }}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span className="hide-md">Prev</span>
        </button>

        <div className="rail-track" role="tablist" aria-label="Destinations">
          <div className="rail-line" aria-hidden="true">
            <div className="rail-line-fill" style={{ width: `${progressPct}%` }} />
          </div>
          {DESTINATIONS.map((dest) => {
            const isActive = dest.id === activeDestination;
            const isVisited = visited.has(dest.id);
            return (
              <button
                key={dest.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${dest.code} ${dest.label}${isVisited ? ' (explored)' : ''}`}
                className={`rail-node ${isActive ? 'active' : ''} ${isVisited ? 'visited' : ''}`}
                onClick={() => onNavigate(dest.id)}
              >
                <span className="rail-label">
                  {dest.code} · {dest.shortLabel}
                </span>
                <span className="rail-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            className="mono-label hide-md"
            style={{ color: 'var(--text-secondary)', fontSize: '0.64rem' }}
            aria-live="polite"
          >
            {visited.size}/7 Explored
          </span>
          <button
            type="button"
            className="btn-ghost"
            onClick={onNext}
            disabled={current.index === DESTINATIONS.length - 1}
            aria-label="Next destination"
            style={{ opacity: current.index === DESTINATIONS.length - 1 ? 0.35 : 1 }}
          >
            <span className="hide-md">Next</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </>
  );
}
