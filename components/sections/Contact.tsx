'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="contact" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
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
              Contact
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1 }}>
            Get In <span className="text-gradient-gold">Touch</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '48px' }} className="contact-grid">
          {/* Form — neumorphic card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="neo-card"
            style={{ padding: '40px' }}
          >
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will get back to you soon.') }}>
              <div style={{ marginBottom: '20px' }}>
                <label className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Name</label>
                <input type="text" placeholder="Your name" className="neo-input" />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Email</label>
                <input type="email" placeholder="your@email.com" className="neo-input" />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Subject</label>
                <input type="text" placeholder="How can we help?" className="neo-input" />
              </div>
              <div style={{ marginBottom: '24px' }}>
                <label className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Message</label>
                <textarea rows={4} placeholder="Tell us about your inquiry..." className="neo-input" style={{ resize: 'none' }} />
              </div>
              <button type="submit" className="btn-premium" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Info — neumorphic cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="neo-card" style={{ padding: '40px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                {/* Glass icon */}
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '3px 3px 8px var(--neo-shadow-dark), -3px -3px 8px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
                }}>
                  <MapPin size={16} style={{ color: 'var(--gold-text)' }} />
                </div>
                <div>
                  <h4 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Headquarters</h4>
                  <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Dubai, United Arab Emirates</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '3px 3px 8px var(--neo-shadow-dark), -3px -3px 8px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
                }}>
                  <Mail size={16} style={{ color: 'var(--gold-text)' }} />
                </div>
                <div>
                  <h4 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Email</h4>
                  <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px' }}>info@voltrex.com</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '3px 3px 8px var(--neo-shadow-dark), -3px -3px 8px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
                }}>
                  <Phone size={16} style={{ color: 'var(--gold-text)' }} />
                </div>
                <div>
                  <h4 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Phone</h4>
                  <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px' }}>+971 4 XXX XXXX</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
