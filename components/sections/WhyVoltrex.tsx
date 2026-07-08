'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { benefits } from '@/data/benefits'

export function WhyVoltrex() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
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
              Why Voltrex
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1 }}>
            The Voltrex <span className="text-gradient-gold">Advantage</span>
          </h2>
        </motion.div>

        {/* Benefits Grid — neumorphic cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {benefits.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="neo-card"
              style={{ padding: '28px' }}
            >
              {b.stat && (
                <div style={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: 'var(--glass-inset)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  boxShadow: 'inset 3px 3px 8px var(--neo-inset-dark), inset -3px -3px 8px var(--neo-inset-light)',
                  border: '1px solid var(--glass-border)',
                  marginBottom: '12px',
                }}>
                  <span className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '28px', fontWeight: 800 }}>
                    {b.stat}
                  </span>
                </div>
              )}
              {b.statLabel && (
                <p className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>
                  {b.statLabel}
                </p>
              )}
              <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>
                {b.title}
              </h3>
              <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.6 }}>
                {b.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
