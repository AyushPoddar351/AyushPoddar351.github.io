import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Cpu, Github, Radar } from 'lucide-react';
import {
  IDENTITY,
  ROBOTICS_DOMAINS,
  ROBOTICS_PHASES,
  ROBOTICS_PROGRESS,
} from '../data/portfolio';

interface RoboticsViewProps {
  onNext: () => void;
  onInspectRoboRAG: () => void;
}

const STATUS_LABEL: Record<string, { text: string; className: string }> = {
  building: { text: 'Active Foundation', className: 'chip chip-cyan' },
  exploring: { text: 'Exploring', className: 'chip chip-teal' },
  target: { text: 'Long-Term Goal', className: 'chip' },
};

export function RoboticsView({ onNext, onInspectRoboRAG }: RoboticsViewProps) {
  const [activePhase, setActivePhase] = useState(1);
  const progressPct = Math.round(
    (ROBOTICS_PROGRESS.completedWeeks / ROBOTICS_PROGRESS.totalWeeks) * 100,
  );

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
          marginBottom: 14,
        }}
      >
        <div>
          <div className="mono-label" style={{ color: '#5eead4', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Radar size={13} aria-hidden="true" /> Destination 06 · Next Specialisation
          </div>
          <h2 className="display-title" style={{ fontSize: 'clamp(1.65rem, 3.8vw, 2.55rem)', marginTop: 4 }}>
            The Future — Robotics &amp; Embodied AI
          </h2>
          <p style={{ margin: '6px 0 0', color: '#cbd5e1', fontSize: '0.92rem', maxWidth: 740, lineHeight: 1.6 }}>
            Building on my graduate foundation in AI engineering, backend automation, and multi-agent systems, Robotics and Embodied AI is my next area of specialisation — pursued from first principles through math, C++, ROS 2, simulation, and perception.
          </p>
        </div>

        <a
          className="btn-primary"
          href={IDENTITY.roboticsRepo}
          target="_blank"
          rel="noreferrer"
          style={{ borderColor: 'rgba(20, 184, 166, 0.8)' }}
        >
          <Github size={15} aria-hidden="true" /> Learning Journey Repo <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Live Progress Bar grounded in GitHub PROGRESS.md */}
      <div className="panel" style={{ padding: '14px 18px', marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <span className="mono-label" style={{ fontSize: '0.64rem', color: '#99f6e4' }}>
            {ROBOTICS_PROGRESS.totalWeeks}-Week Curriculum · Simulation-First ({ROBOTICS_PROGRESS.environment})
          </span>
          <span className="chip chip-teal">{ROBOTICS_PROGRESS.summary}</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={ROBOTICS_PROGRESS.completedWeeks}
          aria-valuemin={0}
          aria-valuemax={ROBOTICS_PROGRESS.totalWeeks}
          aria-label="Robotics learning journey progress"
          style={{
            height: 7,
            borderRadius: 999,
            background: 'rgba(15, 29, 54, 0.85)',
            overflow: 'hidden',
            border: '1px solid rgba(20, 184, 166, 0.25)',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.7 }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #14b8a6, #22d3ee)',
              boxShadow: '0 0 12px rgba(34, 211, 238, 0.6)',
            }}
          />
        </div>
      </div>

      {/* Research Bridge Banner linking RoboRAG */}
      <div
        className="panel-subtle"
        style={{
          padding: '13px 18px',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          borderColor: 'rgba(251, 191, 36, 0.32)',
          background: 'linear-gradient(90deg, rgba(251, 191, 36, 0.08), rgba(7, 15, 32, 0.78))',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Cpu size={16} color="#fbbf24" aria-hidden="true" />
          <div style={{ fontSize: '0.84rem', color: '#e2e8f0' }}>
            <strong style={{ color: '#fde68a' }}>Bridge Project — RoboRAG:</strong>{' '}
            Connecting my RAG &amp; agentic AI background directly to ROS 2 + Gazebo robot task planning with experience feedback loops.
          </div>
        </div>
        <button type="button" className="btn-ghost" onClick={onInspectRoboRAG} style={{ borderColor: 'rgba(251,191,36,0.45)', color: '#fef3c7' }}>
          Inspect RoboRAG in Lab <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="two-col-grid">
        {/* 5-Phase Interactive Roadmap */}
        <div className="panel" style={{ padding: 18 }}>
          <div className="mono-label" style={{ fontSize: '0.64rem', marginBottom: 10, color: '#5eead4' }}>
            Structured Learning Roadmap
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ROBOTICS_PHASES.map((ph) => {
              const expanded = ph.phase === activePhase;
              return (
                <button
                  key={ph.phase}
                  type="button"
                  onClick={() => setActivePhase(ph.phase)}
                  style={{
                    textAlign: 'left',
                    padding: '11px 13px',
                    borderRadius: 10,
                    cursor: 'pointer',
                    border: `1px solid ${
                      expanded ? 'rgba(20, 184, 166, 0.7)' : 'rgba(148, 163, 184, 0.14)'
                    }`,
                    background: expanded ? 'rgba(20, 184, 166, 0.11)' : 'rgba(4, 10, 22, 0.5)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className="mono-label" style={{ fontSize: '0.6rem', color: ph.status === 'in_progress' ? '#5eead4' : '#94a3b8' }}>
                      Phase {ph.phase} · {ph.weeks}
                    </span>
                    <span className={ph.status === 'in_progress' ? 'chip chip-teal' : 'chip'} style={{ fontSize: '0.58rem', padding: '1px 7px' }}>
                      {ph.status === 'in_progress' ? 'In Progress' : 'Upcoming'}
                    </span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem', marginTop: 4 }}>
                    {ph.title}
                  </div>
                  {expanded && (
                    <div style={{ marginTop: 6 }}>
                      <p style={{ margin: '0 0 8px', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {ph.detail}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {ph.topics.map((t) => (
                          <span key={t} className="chip" style={{ fontSize: '0.64rem' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spatial Domain Map */}
        <div className="panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="mono-label" style={{ fontSize: '0.64rem', color: '#22d3ee', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Compass size={13} aria-hidden="true" /> Target Research &amp; Engineering Space
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 9 }}>
            {ROBOTICS_DOMAINS.map((domain) => {
              const st = STATUS_LABEL[domain.status];
              return (
                <div
                  key={domain.id}
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    background: 'rgba(4, 10, 22, 0.62)',
                    border: '1px solid rgba(56, 189, 248, 0.14)',
                  }}
                >
                  <span className={st.className} style={{ fontSize: '0.58rem', padding: '1px 7px' }}>
                    {st.text}
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', marginTop: 7 }}>
                    {domain.title}
                  </div>
                  <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    {domain.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto' }}>
            <button type="button" className="btn-primary" onClick={onNext}>
              Proceed to Connect <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
