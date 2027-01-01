import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Maximize2, Minimize2, Orbit } from 'lucide-react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { PROJECTS } from '../data/portfolio';

interface ProjectsViewProps {
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onNext: () => void;
}

export function ProjectsView({ activeProjectId, onSelectProject, onNext }: ProjectsViewProps) {
  const [blueprintFocus, setBlueprintFocus] = useState(false);
  const activeProject =
    PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];

  const handleSelect = (id: string) => {
    onSelectProject(id);
  };

  return (
    <div
      className="stage-interactive dest-scroll custom-scroll"
      style={{ maxWidth: 1180, width: '100%', margin: '0 auto' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        <div>
          <div className="mono-label">Destination 03 · Projects Laboratory</div>
          <h2 className="display-title" style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.4rem)', marginTop: 4 }}>
            Interactive System Lab
          </h2>
          <p style={{ margin: '5px 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Select a project node (or click its glowing artifact in the 3D ring) to focus the camera and step into its architecture.
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={onNext}>
          Next: Experience <ArrowRight size={14} />
        </button>
      </div>

      {/* Immersive Blueprint Mode when focused */}
      {blueprintFocus ? (
        <AnimatePresence mode="wait">
          <motion.section
            key={`bp-${activeProject.id}`}
            className="panel"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 18 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <div className="mono-label" style={{ fontSize: '0.64rem' }}>
                  Architecture Blueprint · {activeProject.category} · {activeProject.year}
                </div>
                <h3 className="display-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.15rem)', marginTop: 4 }}>
                  {activeProject.title}
                </h3>
                <p style={{ margin: '4px 0 0', color: '#bae6fd', fontSize: '0.95rem' }}>
                  {activeProject.tagline}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="btn-ghost" onClick={() => setBlueprintFocus(false)}>
                  <Minimize2 size={14} aria-hidden="true" /> Exit Blueprint
                </button>
                <a className="btn-primary" href={activeProject.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={14} aria-hidden="true" /> Repository <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <ArchitectureDiagram
              title={`${activeProject.title} — System Flow (${activeProject.diagram.nodes.length} nodes · ${activeProject.diagram.edges.length} links)`}
              {...activeProject.diagram}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {PROJECTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={p.id === activeProject.id ? 'chip chip-cyan' : 'chip'}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSelect(p.id)}
                  >
                    {p.shortTitle}
                  </button>
                ))}
              </div>
              <span className="mono-label" style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                Switch nodes to compare architectures
              </span>
            </div>
          </motion.section>
        </AnimatePresence>
      ) : (
        <div className="projects-layout">
          {/* Node Selector Column */}
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
            role="tablist"
            aria-label="Featured projects"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              const isRobo = project.id === 'roborag';
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(project.id)}
                  className="panel-subtle"
                  style={{
                    textAlign: 'left',
                    padding: '12px 14px',
                    cursor: 'pointer',
                    borderColor: isSelected
                      ? isRobo
                        ? 'rgba(251, 191, 36, 0.7)'
                        : 'rgba(34, 211, 238, 0.7)'
                      : undefined,
                    background: isSelected
                      ? isRobo
                        ? 'rgba(251, 191, 36, 0.1)'
                        : 'rgba(34, 211, 238, 0.12)'
                      : 'rgba(7, 15, 32, 0.74)',
                    transition: 'all 180ms ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <span
                      className="mono-label"
                      style={{ fontSize: '0.6rem', color: isRobo ? '#fcd34d' : 'var(--cyan)' }}
                    >
                      LAB-0{idx + 1} · {project.year}
                    </span>
                    {isSelected && <Orbit size={13} color={isRobo ? '#fcd34d' : '#22d3ee'} aria-hidden="true" />}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.96rem' }}>
                    {project.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {project.category}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Project Dossier */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.id}
              className="panel"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="mono-label" style={{ fontSize: '0.64rem' }}>
                      {activeProject.category}
                    </span>
                    <span className="chip" style={{ fontSize: '0.62rem' }}>{activeProject.year}</span>
                  </div>
                  <h3 className="display-title" style={{ fontSize: 'clamp(1.35rem, 2.6vw, 1.85rem)', marginTop: 5 }}>
                    {activeProject.title}
                  </h3>
                  <p style={{ margin: '5px 0 0', color: '#bae6fd', fontSize: '0.92rem' }}>
                    {activeProject.tagline}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setBlueprintFocus(true)}
                  >
                    <Maximize2 size={13} aria-hidden="true" /> Blueprint
                  </button>
                  <a
                    className="btn-primary"
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ padding: '9px 16px', fontSize: '0.82rem' }}
                  >
                    <Github size={14} aria-hidden="true" /> Repository <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
                <div style={{ padding: 13, borderRadius: 10, background: 'rgba(4, 11, 24, 0.6)', border: '1px solid rgba(56, 189, 248, 0.12)' }}>
                  <div className="mono-label" style={{ fontSize: '0.62rem', marginBottom: 4 }}>Overview</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    {activeProject.overview}
                  </p>
                </div>
                <div style={{ padding: 13, borderRadius: 10, background: 'rgba(4, 11, 24, 0.6)', border: '1px solid rgba(56, 189, 248, 0.12)' }}>
                  <div className="mono-label" style={{ fontSize: '0.62rem', color: '#5eead4', marginBottom: 4 }}>Problem Addressed</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    {activeProject.problem}
                  </p>
                </div>
              </div>

              <div>
                <div className="mono-label" style={{ fontSize: '0.62rem', marginBottom: 7 }}>
                  Architecture &amp; Workflow
                </div>
                <ArchitectureDiagram {...activeProject.diagram} />
              </div>

              <div>
                <div className="mono-label" style={{ fontSize: '0.62rem', marginBottom: 6 }}>
                  Implementation Details
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.6 }}>
                  {activeProject.implementation.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {activeProject.technologies.map((tech) => (
                  <span key={tech} className="chip chip-cyan">{tech}</span>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
