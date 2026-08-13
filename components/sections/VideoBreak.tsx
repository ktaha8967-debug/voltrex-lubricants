'use client'

import { motion } from 'framer-motion'

interface VideoBreakProps {
  title: string
  subtitle: string
  imageUrl: string
}

export function VideoBreak({ title, subtitle, imageUrl }: VideoBreakProps) {
  return (
    <div style={{ position: 'relative', height: '65vh', overflow: 'hidden' }}>
      <img loading="lazy" src={imageUrl}
        alt={title}
        loading="lazy"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5) saturate(1.1)' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'var(--hero-overlay)' }} />
      
      {/* Content */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            padding: '48px 64px',
            borderRadius: '24px',
            background: 'var(--glass-bg-strong)',
            border: '1px solid var(--glass-border)',
            boxShadow: '12px 12px 30px var(--neo-shadow-dark), -12px -12px 30px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
          className="video-break-panel"
        >
          <p className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '16px', fontWeight: 500 }}>
            {subtitle}
          </p>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, lineHeight: 1.1 }}>
            {title}
          </h2>
        </motion.div>
      </div>
    </div>
  )
}
