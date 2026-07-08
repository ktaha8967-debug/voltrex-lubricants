'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=85', title: 'Engine Technology' },
  { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=85', title: 'Manufacturing' },
  { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=85', title: 'Performance' },
  { url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=85', title: 'Research Lab' },
  { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=85', title: 'Heavy Industry' },
  { url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=85', title: 'Innovation' },
  { url: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&q=85', title: 'Industrial Power' },
  { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=85', title: 'Marine Systems' },
  { url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=85', title: 'Logistics' },
]

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="gallery" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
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
              Gallery
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1 }}>
            Visual <span className="text-gradient-gold">Excellence</span>
          </h2>
        </motion.div>

        {/* Gallery Grid — neumorphic image cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }} className="gallery-grid">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="neo-card-sm"
              style={{ overflow: 'hidden', position: 'relative', aspectRatio: i % 3 === 0 ? '1/1.2' : '4/3', cursor: 'pointer' }}
            >
              <img
                src={img.url}
                alt={img.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                onMouseEnter={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1.05)' }}
                onMouseLeave={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'var(--card-gradient)', opacity: 0, transition: 'opacity 0.3s' }} className="hover-overlay" />
              <div style={{ position: 'absolute', bottom: '16px', left: '16px', opacity: 0, transition: 'opacity 0.3s' }} className="hover-text">
                <span className="font-accent" style={{ color: 'var(--text-primary)', fontSize: '12px', letterSpacing: '1px' }}>{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
