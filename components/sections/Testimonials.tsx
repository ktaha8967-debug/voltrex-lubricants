'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmad Al-Rashid',
    role: 'Fleet Manager, Emirates Transport',
    text: 'Voltrex lubricants reduced our engine maintenance costs by 35%. The extended drain intervals and superior protection are exactly what our fleet needed.',
    rating: 5,
  },
  {
    name: 'Sarah Mitchell',
    role: 'Technical Director, Gulf Marine',
    text: 'Switching to Voltrex marine oils was a game-changer. Our vessel engines run smoother and the corrosion resistance in saltwater conditions is outstanding.',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Operations Head, Heavy Industries Co.',
    text: 'In our mining operations, equipment failure means costly downtime. Voltrex industrial lubricants have virtually eliminated lubricant-related breakdowns.',
    rating: 5,
  },
  {
    name: 'Omar Hassan',
    role: 'Workshop Owner, Dubai Auto Center',
    text: 'My customers keep coming back because they notice the difference. Voltrex engine oils deliver visible performance improvement from the first use.',
    rating: 5,
  },
  {
    name: 'Lisa Chen',
    role: 'Procurement Manager, AsiaPacific Logistics',
    text: 'The quality consistency across every batch gives us confidence. Voltrex certifications and testing standards exceed what we expected from a premium brand.',
    rating: 5,
  },
]

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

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
              Testimonials
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1 }}>
            Trusted <span className="text-gradient-gold">Worldwide</span>
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="neo-card-lg" style={{ padding: '48px', position: 'relative', overflow: 'hidden' }}>
            {/* Quote Icon */}
            <div style={{
              position: 'absolute',
              top: '32px',
              right: '40px',
              opacity: 0.06,
            }}>
              <Quote size={120} style={{ color: 'var(--gold)' }} />
            </div>

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Stars */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="var(--gold)" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                ))}
              </div>

              {/* Quote Text */}
              <p className="font-body" style={{
                color: 'var(--text-secondary)',
                fontSize: 'clamp(16px, 2.5vw, 20px)',
                lineHeight: 1.8,
                marginBottom: '32px',
                fontStyle: 'italic',
                maxWidth: '700px',
              }}>
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
                }}>
                  <span className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '16px', fontWeight: 700 }}>
                    {testimonials[current].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600 }}>
                    {testimonials[current].name}
                  </h4>
                  <p className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '12px', letterSpacing: '0.5px' }}>
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              position: 'absolute',
              bottom: '32px',
              right: '40px',
            }}>
              {/* Dots */}
              <div style={{ display: 'flex', gap: '6px', marginRight: '8px' }}>
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    style={{
                      width: i === current ? '24px' : '6px',
                      height: '6px',
                      borderRadius: '3px',
                      background: i === current ? 'var(--gold)' : 'var(--text-dim)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      padding: 0,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={prev}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--gold-text)',
                  boxShadow: '3px 3px 8px var(--neo-shadow-dark), -3px -3px 8px var(--neo-shadow-light)',
                  transition: 'all 0.3s ease',
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--glass-bg)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--gold-text)',
                  boxShadow: '3px 3px 8px var(--neo-shadow-dark), -3px -3px 8px var(--neo-shadow-light)',
                  transition: 'all 0.3s ease',
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
