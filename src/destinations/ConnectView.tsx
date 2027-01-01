import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { COLLABORATION_TOPICS, EXTRA_INFO, IDENTITY } from '../data/portfolio';

interface ConnectViewProps {
  onRestart: () => void;
}

export function ConnectView({ onRestart }: ConnectViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly accessible.
    }
  };

  return (
    <motion.div
      className="stage-interactive dest-scroll custom-scroll"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ maxWidth: 820, width: '100%', margin: '0 auto', textAlign: 'center' }}
    >
      <div className="panel" style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
        <div className="mono-label">Destination 07 · Signal Relay</div>
        <h2 className="display-title" style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3rem)', marginTop: 8 }}>
          Let&apos;s build what comes next
        </h2>
        <p style={{ margin: '12px auto 18px', maxWidth: 590, color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65 }}>
          I&apos;m open to conversations across software &amp; AI engineering, applied multi-agent systems, collaborations, and research toward robotics and embodied AI.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
          {COLLABORATION_TOPICS.map((topic) => (
            <span key={topic} className="chip chip-cyan">
              {topic}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <a className="btn-primary" href={`mailto:${IDENTITY.email}`}>
            <Mail size={16} aria-hidden="true" /> {IDENTITY.email}
          </a>
          <button type="button" className="btn-ghost" onClick={handleCopy} aria-live="polite">
            {copied ? <Check size={15} color="#5eead4" /> : <Copy size={15} />}
            {copied ? 'Email copied' : 'Copy email'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 14 }}>
          <a className="btn-ghost" href={IDENTITY.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a className="btn-ghost" href={IDENTITY.github} target="_blank" rel="noreferrer">
            <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a className="btn-ghost" href={IDENTITY.roboticsRepo} target="_blank" rel="noreferrer">
            Robotics Journey <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div
          style={{
            marginTop: 26,
            paddingTop: 16,
            borderTop: '1px solid rgba(148, 163, 184, 0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ textAlign: 'left', maxWidth: 480 }}>
            {EXTRA_INFO.community}
          </span>
          <button type="button" className="btn-ghost" onClick={onRestart}>
            <RotateCcw size={13} aria-hidden="true" /> Restart journey
          </button>
        </div>
      </div>
    </motion.div>
  );
}
