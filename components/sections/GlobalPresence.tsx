'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function GlobalPresence() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="global" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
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
              Global Presence
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>
            Expanding <span className="text-gradient-gold">Worldwide</span>
          </h2>
          <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
            From our base in Dubai, we're rapidly expanding across the globe to bring premium lubricant technology to every market.
          </p>
        </motion.div>

        {/* World Map — neumorphic frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="neo-card-lg global-map-card"
          style={{ overflow: 'hidden', padding: '40px', marginBottom: '60px' }}
        >
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=85"
            alt="Global Presence"
            style={{ width: '100%', height: 'auto', borderRadius: '14px', opacity: 0.85 }}
          />
        </motion.div>

        {/* Stats — neumorphic inset cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {[
            { num: '12+', label: 'Countries Served' },
            { num: '3', label: 'Manufacturing Hubs' },
            { num: '50+', label: 'Distribution Partners' },
            { num: '5', label: 'Regional Offices' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="neo-card"
              style={{ padding: '32px', textAlign: 'center' }}
            >
              <div className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '40px', fontWeight: 800, marginBottom: '8px' }}>{stat.num}</div>
              <div className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
