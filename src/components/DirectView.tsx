import { ArrowUpRight, Award, Compass, Github, Linkedin, Mail } from 'lucide-react';
import {
  CERTIFICATIONS,
  COLLABORATION_TOPICS,
  EDUCATION,
  EXPERIENCES,
  EXTRA_INFO,
  FOUNDATION_CLUSTERS,
  IDENTITY,
  PROJECTS,
  PUBLICATIONS,
  ROBOTICS_PHASES,
  ROBOTICS_PROGRESS,
} from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface DirectViewProps {
  onReturnToJourney: () => void;
}

/**
 * Conventional scrollable fallback view for visitors who prefer direct reading,
 * rapid recruiter scanning, or reduced-motion accessibility.
 */
export function DirectView({ onReturnToJourney }: DirectViewProps) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'radial-gradient(ellipse at 50% 0%, #091834 0%, #030712 52%)',
        color: 'var(--text-primary)',
      }}
    >
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'rgba(3, 7, 18, 0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(56, 189, 248, 0.14)',
        }}
      >
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '0.04em' }}>
              {IDENTITY.fullName}
            </div>
            <div className="mono-label" style={{ fontSize: '0.62rem', color: 'var(--text-secondary)' }}>
              Direct Portfolio View
            </div>
          </div>
          <nav aria-label="Section shortcuts" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <a className="btn-ghost" href="#dv-foundations">Foundations</a>
            <a className="btn-ghost" href="#dv-projects">Projects</a>
            <a className="btn-ghost" href="#dv-experience">Experience</a>
            <a className="btn-ghost" href="#dv-research">Research</a>
            <a className="btn-ghost" href="#dv-robotics">Robotics</a>
            <button type="button" className="btn-primary" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={onReturnToJourney}>
              <Compass size={14} /> Interactive Journey
            </button>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: 1080, margin: '0 auto', padding: '44px 20px 80px', display: 'flex', flexDirection: 'column', gap: 56 }}>
        {/* Intro */}
        <section>
          <div className="mono-label">01 · Introduction · {IDENTITY.statusLine}</div>
          <h1 className="display-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.3rem)', marginTop: 8 }}>
            {IDENTITY.headline}
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#a5f3fc', marginTop: 10, marginBottom: 14 }}>
            {IDENTITY.tagline}
          </p>
          <p style={{ maxWidth: 740, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {IDENTITY.aboutSummary}
          </p>
          <p style={{ maxWidth: 720, color: '#cbd5e1', lineHeight: 1.65, fontStyle: 'italic', marginTop: 10 }}>
            &ldquo;{IDENTITY.philosophy}&rdquo;
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
            {IDENTITY.roles.map((role) => (
              <span key={role} className="chip chip-cyan">
                {role}
              </span>
            ))}
          </div>
        </section>

        {/* Foundations */}
        <section id="dv-foundations">
          <div className="mono-label">02 · Foundations</div>
          <h2 className="display-title" style={{ fontSize: '1.85rem', marginTop: 6, marginBottom: 16 }}>
            Education & Technical Domains
          </h2>
          <div className="panel" style={{ padding: 20, marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.08rem' }}>
              {EDUCATION.degree}
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
              {EDUCATION.institution} · {EDUCATION.period} · <strong style={{ color: '#a5f3fc' }}>{EDUCATION.score}</strong>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {FOUNDATION_CLUSTERS.map((c) => (
              <div key={c.id} className="panel-subtle" style={{ padding: 16 }}>
                <div className="mono-label" style={{ fontSize: '0.62rem' }}>{c.category}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginTop: 4 }}>{c.title}</div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{c.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {c.items.map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>Certifications:</strong> {CERTIFICATIONS.slice(0, 5).join(' · ')}
          </div>
        </section>

        {/* Projects */}
        <section id="dv-projects">
          <div className="mono-label">03 · Projects Laboratory</div>
          <h2 className="display-title" style={{ fontSize: '1.85rem', marginTop: 6, marginBottom: 16 }}>
            Selected Engineering Systems
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {PROJECTS.map((p) => (
              <article key={p.id} className="panel" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div className="mono-label" style={{ fontSize: '0.62rem' }}>{p.category} · {p.year}</div>
                    <h3 className="display-title" style={{ fontSize: '1.3rem', marginTop: 4 }}>{p.title}</h3>
                  </div>
                  <a className="btn-ghost" href={p.githubUrl} target="_blank" rel="noreferrer">
                    <Github size={14} /> GitHub <ArrowUpRight size={13} />
                  </a>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{p.overview}</p>
                <ul style={{ margin: '0 0 14px', paddingLeft: 18, color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {p.implementation.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ArchitectureDiagram {...p.diagram} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                  {p.technologies.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="dv-experience">
          <div className="mono-label">04 · Professional Experience</div>
          <h2 className="display-title" style={{ fontSize: '1.85rem', marginTop: 6, marginBottom: 16 }}>
            Industry & Applied AI Internships
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="panel" style={{ padding: 20 }}>
                <div className="mono-label" style={{ fontSize: '0.64rem' }}>
                  {exp.period}{exp.mode ? ` · ${exp.mode}` : ''}
                </div>
                <h3 className="display-title" style={{ fontSize: '1.28rem', marginTop: 4 }}>
                  {exp.role} — {exp.company}
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{exp.summary}</p>
                <ul style={{ paddingLeft: 18, color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {exp.diagram && <ArchitectureDiagram {...exp.diagram} />}
              </article>
            ))}
          </div>
        </section>

        {/* Research */}
        <section id="dv-research">
          <div className="mono-label">05 · Research Zone</div>
          <h2 className="display-title" style={{ fontSize: '1.85rem', marginTop: 6, marginBottom: 16 }}>
            Publications & Award
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 12 }}>
            {PUBLICATIONS.map((pub) => (
              <article key={pub.id} className="panel-subtle" style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                  <span className="mono-label" style={{ fontSize: '0.62rem' }}>
                    {pub.venue} · {pub.year}
                  </span>
                  {pub.award && (
                    <span className="chip chip-amber">
                      <Award size={11} /> Best Paper Award
                    </span>
                  )}
                </div>
                <h3 className="display-title" style={{ fontSize: '1.05rem', lineHeight: 1.3 }}>{pub.title}</h3>
                <div style={{ fontSize: '0.76rem', color: '#7dd3fc', marginTop: 5 }}>{pub.fullVenue}</div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{pub.summary}</p>
                {pub.githubUrl && (
                  <a className="btn-ghost" href={pub.githubUrl} target="_blank" rel="noreferrer">
                    <Github size={13} /> Repository
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Robotics */}
        <section id="dv-robotics">
          <div className="mono-label">06 · The Future — Next Specialisation</div>
          <h2 className="display-title" style={{ fontSize: '1.85rem', marginTop: 6, marginBottom: 10 }}>
            Robotics & Embodied AI
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 740, lineHeight: 1.65 }}>
            Building on my graduate foundation in AI engineering and multi-agent systems, Robotics and Embodied AI is my next area of specialisation — pursued through a structured {ROBOTICS_PROGRESS.totalWeeks}-week curriculum ({ROBOTICS_PROGRESS.summary}).
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginTop: 14 }}>
            {ROBOTICS_PHASES.map((ph) => (
              <div key={ph.phase} className="panel-subtle" style={{ padding: 14 }}>
                <div className="mono-label" style={{ fontSize: '0.62rem' }}>
                  Phase {ph.phase} · {ph.weeks}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginTop: 4 }}>{ph.title}</div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{ph.detail}</p>
              </div>
            ))}
          </div>
          <a className="btn-primary" style={{ marginTop: 16 }} href={IDENTITY.roboticsRepo} target="_blank" rel="noreferrer">
            <Github size={15} /> Robotics & Embodied AI Journey <ArrowUpRight size={14} />
          </a>
        </section>

        {/* Connect */}
        <section id="dv-connect" className="panel" style={{ padding: 24 }}>
          <div className="mono-label">07 · Connect</div>
          <h2 className="display-title" style={{ fontSize: '1.7rem', marginTop: 6 }}>
            Let&apos;s build something meaningful
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 640 }}>
            Open to discussing: {COLLABORATION_TOPICS.join(', ')}.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
            <a className="btn-primary" href={`mailto:${IDENTITY.email}`}>
              <Mail size={15} /> {IDENTITY.email}
            </a>
            <a className="btn-ghost" href={IDENTITY.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a className="btn-ghost" href={IDENTITY.github} target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub
            </a>
          </div>
          <div style={{ marginTop: 18, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Community: {EXTRA_INFO.community}
          </div>
        </section>
      </main>
    </div>
  );
}
