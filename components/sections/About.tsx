'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} id="about" style={{ padding: '140px 0', background: 'var(--bg)', position: 'relative' }} className="section-pad">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
          className="section-header-mobile"
        >
          {/* Glass label badge */}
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
              About Voltrex
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '24px' }}>
            Redefining Lubricant<br />
            <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto' }}>
            Founded in 2024, Voltrex Lubricants is a bold new force in the global lubricant industry. 
            We combine cutting-edge formulation science with an uncompromising commitment to quality.
          </p>
        </motion.div>

        {/* Image + Text Split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center', marginBottom: '120px' }} className="about-split">
          {/* Image — neumorphic frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              position: 'relative',
              aspectRatio: '4/3',
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '10px 10px 25px var(--neo-shadow-dark), -10px -10px 25px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.04)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=85"
              alt="Modern Laboratory"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'var(--section-gradient)' }} />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '28px', fontWeight: 700, marginBottom: '20px', lineHeight: 1.2 }}>
              Built Different. Built Better.
            </h3>
            <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.8, marginBottom: '32px' }}>
              From our state-of-the-art R&D center to precision manufacturing, every Voltrex product 
              undergoes rigorous testing to meet the highest international standards. We don't just make 
              lubricants — we engineer performance.
            </p>
            {/* Stats — neumorphic inset grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }} className="about-stats">
              {[
                { num: '50+', label: 'Formulations' },
                { num: '12', label: 'Countries' },
                { num: '100%', label: 'Quality Tested' },
                { num: '24/7', label: 'Support' },
              ].map((stat) => (
                <div key={stat.label} style={{
                  padding: '20px',
                  borderRadius: '14px',
                  background: 'var(--glass-inset)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  boxShadow: 'inset 3px 3px 8px var(--neo-inset-dark), inset -3px -3px 8px var(--neo-inset-light)',
                  border: '1px solid var(--glass-border)',
                }}>
                  <div className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '28px', fontWeight: 800 }}>{stat.num}</div>
                  <div className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', marginTop: '4px' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mission / Vision Cards — neumorphic */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {[
            {
              title: 'Our Mission',
              text: 'To deliver world-class lubricant solutions that maximize engine performance and longevity, backed by relentless innovation and scientific rigor.',
              img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=85',
            },
            {
              title: 'Our Vision',
              text: 'To become the most trusted premium lubricant brand globally, recognized for engineering excellence and sustainable practices.',
              img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=85',
            },
            {
              title: 'Our Promise',
              text: 'Every product that bears the Voltrex name is formulated, tested, and certified to exceed the most demanding performance standards.',
              img: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&q=85',
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
              className="neo-card"
              style={{ overflow: 'hidden' }}
            >
              <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'var(--card-gradient)' }} />
              </div>
              <div style={{ padding: '28px' }}>
                <h4 className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>{card.title}</h4>
                <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7 }}>{card.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
