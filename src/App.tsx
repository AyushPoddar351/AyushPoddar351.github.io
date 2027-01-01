import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DirectView } from './components/DirectView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FallbackCanvas } from './components/FallbackCanvas';
import { JourneyHUD } from './components/JourneyHUD';
import { JourneyMapOverlay } from './components/JourneyMapOverlay';
import { DESTINATIONS, PROJECTS } from './data/portfolio';
import { ConnectView } from './destinations/ConnectView';
import { ExperienceView } from './destinations/ExperienceView';
import { FoundationsView } from './destinations/FoundationsView';
import { IntroView } from './destinations/IntroView';
import { ProjectsView } from './destinations/ProjectsView';
import { ResearchView } from './destinations/ResearchView';
import { RoboticsView } from './destinations/RoboticsView';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useWebGLSupport } from './hooks/useWebGLSupport';
import type { DestinationId } from './types/journey';

const SpatialScene = lazy(() => import('./components/SpatialScene'));

function getInitialDestination(): DestinationId {
  if (typeof window === 'undefined') return 'intro';
  const raw = window.location.hash.replace('#', '');
  const match = DESTINATIONS.find((d) => d.id === raw);
  return match ? match.id : 'intro';
}

export default function App() {
  const [activeDestination, setActiveDestination] = useState<DestinationId>(getInitialDestination);
  const [visited, setVisited] = useState<Set<DestinationId>>(() => new Set([getInitialDestination()]));
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [mapOpen, setMapOpen] = useState(false);
  const [directView, setDirectView] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const webglActive = webglSupported && !webglFailed;

  const navigate = useCallback((id: DestinationId) => {
    setActiveDestination(id);
    setVisited((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    if (typeof window !== 'undefined' && window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
  }, []);

  const handleNext = useCallback(() => {
    const idx = DESTINATIONS.findIndex((d) => d.id === activeDestination);
    if (idx < DESTINATIONS.length - 1) {
      navigate(DESTINATIONS[idx + 1].id);
    }
  }, [activeDestination, navigate]);

  const handlePrev = useCallback(() => {
    const idx = DESTINATIONS.findIndex((d) => d.id === activeDestination);
    if (idx > 0) {
      navigate(DESTINATIONS[idx - 1].id);
    }
  }, [activeDestination, navigate]);

  const handleContextLost = useCallback(() => {
    setWebglFailed(true);
  }, []);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHash = () => {
      const id = getInitialDestination();
      setActiveDestination(id);
      setVisited((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  // Body scroll class for direct fallback view
  useEffect(() => {
    document.body.classList.toggle('direct-mode', directView);
    return () => document.body.classList.remove('direct-mode');
  }, [directView]);

  // Keyboard shortcuts
  useEffect(() => {
    if (directView) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' && mapOpen) {
        setMapOpen(false);
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setMapOpen((v) => !v);
        return;
      }
      if (mapOpen) return;

      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key >= '1' && e.key <= '7') {
        const idx = Number(e.key) - 1;
        if (DESTINATIONS[idx]) navigate(DESTINATIONS[idx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [directView, handleNext, handlePrev, mapOpen, navigate]);

  if (directView) {
    return <DirectView onReturnToJourney={() => setDirectView(false)} />;
  }

  return (
    <div className="app-shell">
      <a href="#main-stage" className="skip-link">
        Skip to content
      </a>

      {/* Background spatial environment (lazy-loaded Three.js with graceful 2D fallback) */}
      {webglActive ? (
        <ErrorBoundary
          fallback={
            <FallbackCanvas activeDestination={activeDestination} reducedMotion={reducedMotion} />
          }
        >
          <Suspense
            fallback={
              <FallbackCanvas activeDestination={activeDestination} reducedMotion={reducedMotion} />
            }
          >
            <SpatialScene
              activeDestination={activeDestination}
              activeProjectId={activeDestination === 'projects' ? activeProjectId : null}
              onSelectProject={setActiveProjectId}
              reducedMotion={reducedMotion}
              onContextLost={handleContextLost}
            />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <FallbackCanvas activeDestination={activeDestination} reducedMotion={reducedMotion} />
      )}

      <div className="spatial-vignette" aria-hidden="true" />

      <JourneyHUD
        activeDestination={activeDestination}
        visited={visited}
        onNavigate={navigate}
        onPrev={handlePrev}
        onNext={handleNext}
        onOpenMap={() => setMapOpen(true)}
        onToggleDirectView={() => setDirectView(true)}
        webglActive={webglActive}
      />

      <main id="main-stage" className="stage-layer">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDestination}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              maxHeight: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            {activeDestination === 'intro' && (
              <IntroView
                onBegin={() => navigate('foundations')}
                onOpenMap={() => setMapOpen(true)}
              />
            )}
            {activeDestination === 'foundations' && (
              <FoundationsView onNext={() => navigate('projects')} />
            )}
            {activeDestination === 'projects' && (
              <ProjectsView
                activeProjectId={activeProjectId}
                onSelectProject={setActiveProjectId}
                onNext={() => navigate('experience')}
              />
            )}
            {activeDestination === 'experience' && (
              <ExperienceView onNext={() => navigate('research')} />
            )}
            {activeDestination === 'research' && (
              <ResearchView onNext={() => navigate('robotics')} />
            )}
            {activeDestination === 'robotics' && (
              <RoboticsView
                onNext={() => navigate('connect')}
                onInspectRoboRAG={() => {
                  setActiveProjectId('roborag');
                  navigate('projects');
                }}
              />
            )}
            {activeDestination === 'connect' && (
              <ConnectView onRestart={() => navigate('intro')} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <JourneyMapOverlay
        open={mapOpen}
        activeDestination={activeDestination}
        visited={visited}
        onSelect={navigate}
        onClose={() => setMapOpen(false)}
      />
    </div>
  );
}
