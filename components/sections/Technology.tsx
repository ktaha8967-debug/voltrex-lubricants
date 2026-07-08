'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { technologies } from '@/data/technologies'

export function Technology() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="technology" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
          className="section-header-mobile"
        >
          <div style={{
            display: 'inline-block',
            marginBottom: '24px',
            padding: '8px 24px',
            borderRadius: '50px',
            background: 'var(--badge-bg)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
            border: '1px solid var(--glass-border)',
          }}>
            <p className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 500 }}>
              Technology
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>
            Proprietary <span className="text-gradient-gold">Innovation</span>
          </h2>
          <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
            Our in-house R&D team develops breakthrough technologies that set new industry benchmarks.
          </p>
        </motion.div>

        {/* Tech Grid — neumorphic cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="neo-card"
              style={{ padding: '32px' }}
            >
              {/* Icon — glass box */}
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '22px',
                boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
              }}>
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${tech.color}, ${tech.color}80)`,
                  boxShadow: `0 0 16px ${tech.color}30`,
                }} />
              </div>
              
              <p className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
                {tech.tagline}
              </p>
              <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>
                {tech.name}
              </h3>
              <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.6 }}>
                {tech.description}
              </p>

              {/* Features — glass inset */}
              <div style={{
                marginTop: '20px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                padding: '14px',
                borderRadius: '12px',
                background: 'var(--glass-inset)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                boxShadow: 'inset 2px 2px 6px var(--neo-inset-dark), inset -2px -2px 6px var(--neo-inset-light)',
                border: '1px solid var(--border-subtle)',
              }} className="features-2col">
                {tech.features.map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: tech.color, flexShrink: 0, boxShadow: `0 0 6px ${tech.color}40` }} />
                    <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px' }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
