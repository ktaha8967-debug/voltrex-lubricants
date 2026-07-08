'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { applications } from '@/data/applications'

const appImages: Record<string, string> = {
  'sports-cars': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=85',
  'passenger-cars': 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=85',
  'suv': 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=85',
  'heavy-trucks': 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=85',
  'agriculture': 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=85',
  'construction': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=85',
  'mining': 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=85',
  'marine': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=85',
  'industrial-plants': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=85',
  'generators': 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=600&q=85',
  'motorcycles': 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=85',
}

export function Applications() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="applications" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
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
              Applications
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>
            Built For <span className="text-gradient-gold">Every Machine</span>
          </h2>
        </motion.div>

        {/* Applications Grid — neumorphic image cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {applications.map((app, i) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="neo-card"
              style={{ overflow: 'hidden', position: 'relative', height: '260px', cursor: 'pointer' }}
            >
              <img
                src={appImages[app.id] || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=85'}
                alt={app.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                onMouseEnter={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1.05)' }}
                onMouseLeave={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'var(--card-gradient-strong)' }} />
              <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px' }}>
                <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '20px', fontWeight: 700, marginBottom: '6px' }}>{app.name}</h3>
                <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>{app.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
