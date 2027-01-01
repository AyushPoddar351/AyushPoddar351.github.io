import { motion } from 'framer-motion';
import { ArrowRight, Map as MapIcon } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

interface IntroViewProps {
  onBegin: () => void;
  onOpenMap: () => void;
}

export function IntroView({ onBegin, onOpenMap }: IntroViewProps) {
  return (
    <div
      className="stage-interactive"
      style={{
        maxWidth: 780,
        margin: '0 auto',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="chip chip-cyan"
        style={{ letterSpacing: '0.12em', fontSize: '0.68rem', textTransform: 'uppercase' }}
      >
        <span
          className="pulse-ring"
          aria-hidden="true"
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#22d3ee',
            display: 'inline-block',
          }}
        />
        Destination 01 · {IDENTITY.statusLine}
      </motion.div>

      <motion.h1
        className="display-title"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.06 }}
        style={{
          fontSize: 'clamp(2.2rem, 6vw, 4.35rem)',
          fontWeight: 700,
          textShadow: '0 6px 34px rgba(3, 7, 18, 0.9)',
        }}
      >
        {IDENTITY.headline}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14 }}
        style={{
          margin: 0,
          fontSize: 'clamp(1.02rem, 2.2vw, 1.32rem)',
          color: '#bae6fd',
          fontWeight: 400,
          maxWidth: 600,
          textShadow: '0 4px 20px rgba(3, 7, 18, 0.88)',
        }}
      >
        {IDENTITY.tagline}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.22 }}
        style={{
          margin: '2px 0 6px',
          maxWidth: 590,
          fontSize: '0.94rem',
          lineHeight: 1.65,
          color: 'var(--text-secondary)',
          textShadow: '0 2px 14px rgba(3, 7, 18, 0.9)',
        }}
      >
        &ldquo;{IDENTITY.philosophy}&rdquo;
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.28 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 4 }}
      >
        {IDENTITY.roles.map((r) => (
          <span key={r} className="chip" style={{ fontSize: '0.67rem', background: 'rgba(6, 15, 32, 0.75)' }}>
            {r}
          </span>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.34 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 4 }}
      >
        <button type="button" className="btn-primary" onClick={onBegin}>
          Begin exploration <ArrowRight size={16} aria-hidden="true" />
        </button>
        <button type="button" className="btn-ghost" onClick={onOpenMap}>
          <MapIcon size={15} aria-hidden="true" /> Explore map
        </button>
      </motion.div>
    </div>
  );
}
