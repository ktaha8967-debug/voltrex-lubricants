'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function Quality() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="quality" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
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
              Quality Assurance
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1 }}>
            Tested <span className="text-gradient-gold">Beyond Limits</span>
          </h2>
        </motion.div>

        {/* Main Image — neumorphic frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="quality-hero"
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            marginBottom: '60px',
            position: 'relative',
            height: '400px',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '10px 10px 25px var(--neo-shadow-dark), -10px -10px 25px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.04)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=85"
            alt="Research Laboratory"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'var(--card-gradient)' }} />
          <div style={{ position: 'absolute', bottom: '40px', left: '40px' }}>
            <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Advanced R&D Center</h3>
            <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Where science meets performance</p>
          </div>
        </motion.div>

        {/* Quality Grid — neumorphic cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {[
            { title: 'Raw Material Testing', desc: '50+ parameters checked before approval', img: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&q=85' },
            { title: 'Formulation Lab', desc: 'Advanced molecular engineering', img: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&q=85' },
            { title: 'Production Control', desc: 'Real-time batch monitoring', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=85' },
            { title: 'Final Certification', desc: '200+ quality checkpoints', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=85' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="neo-card"
              style={{ overflow: 'hidden' }}
            >
              <div style={{ height: '150px', overflow: 'hidden' }}>
                <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <h4 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>{item.title}</h4>
                <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications — neumorphic pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{ marginTop: '60px', textAlign: 'center' }}
        >
          <p className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '20px' }}>
            Certifications & Standards
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
            {['API SP', 'ACEA C3', 'ISO 9001', 'ILSAC GF-6', 'OEM Approved'].map((cert) => (
              <span key={cert} style={{
                color: 'var(--gold-text)',
                fontSize: '12px',
                padding: '10px 20px',
                background: 'var(--badge-bg)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                fontWeight: 500,
                boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
              }} className="font-accent">
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
