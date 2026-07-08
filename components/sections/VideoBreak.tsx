'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface VideoBreakProps {
  title: string
  subtitle: string
  imageUrl: string
}

export function VideoBreak({ title, subtitle, imageUrl }: VideoBreakProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1])

  return (
    <div ref={ref} style={{ position: 'relative', height: '65vh', overflow: 'hidden' }}>
      <motion.div style={{ y, scale, position: 'absolute', inset: '-20% 0' }}>
        <img src={imageUrl} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5) saturate(1.1)' }} />
        {/* Animated oil shimmer */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(212,175,55,0.06) 0%, transparent 30%, rgba(212,175,55,0.03) 50%, transparent 70%, rgba(212,175,55,0.06) 100%)',
          backgroundSize: '400% 400%',
          animation: 'shimmerMove 6s ease infinite',
        }} />
      </motion.div>
      <div style={{ position: 'absolute', inset: 0, background: 'var(--hero-overlay)' }} />
      
      {/* Content — neumorphic floating panel */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="video-break-panel"
          style={{
            padding: '48px 64px',
            borderRadius: '24px',
            background: 'var(--glass-bg-strong)',
            backdropFilter: 'blur(30px) saturate(1.2)',
            WebkitBackdropFilter: 'blur(30px) saturate(1.2)',
            border: '1px solid var(--glass-border)',
            boxShadow: '12px 12px 30px var(--neo-shadow-dark), -12px -12px 30px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <p className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '16px', fontWeight: 500 }}>
            {subtitle}
          </p>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, lineHeight: 1.1 }}>
            {title}
          </h2>
        </motion.div>
      </div>
      <style>{`
        @keyframes shimmerMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}
