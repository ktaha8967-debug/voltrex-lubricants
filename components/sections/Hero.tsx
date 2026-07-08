'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, ArrowRight } from 'lucide-react'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      ref={containerRef}
      id="home"
      style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'var(--bg)' }}
    >
      {/* Background Image */}
      <motion.div style={{ y: bgY, position: 'absolute', inset: '-20% 0' }}>
        <img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=85"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) saturate(1.2)' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 30%, rgba(212,175,55,0.04) 50%, transparent 70%, rgba(212,175,55,0.08) 100%)',
          backgroundSize: '400% 400%',
          animation: 'oilShimmer 8s ease infinite',
        }} />
      </motion.div>
      
      {/* Theme-aware overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'var(--hero-overlay)' }} />

      {/* Floating Particles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${Math.random() * 3 + 1.5}px`,
              height: `${Math.random() * 3 + 1.5}px`,
              backgroundColor: 'rgba(212, 175, 55, 0.25)',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatUp ${Math.random() * 10 + 8}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              boxShadow: '0 0 6px rgba(212,175,55,0.3)',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y, opacity, position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '900px' }}
      >
        {/* Glass badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-badge"
          style={{
            display: 'inline-block',
            marginBottom: '36px',
            padding: '10px 28px',
            borderRadius: '50px',
            background: 'var(--badge-bg)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '6px 6px 14px var(--neo-shadow-dark), -6px -6px 14px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.04)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <span className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 500 }}>
            Premium Lubricants &bull; Est. 2024
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-heading"
          style={{ fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '32px' }}
        >
          <span style={{ color: 'var(--text-primary)', display: 'block' }}>Engineered.</span>
          <span className="text-gradient-gold" style={{ display: 'block' }}>Perfected.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{ color: 'var(--text-secondary)', fontSize: '17px', lineHeight: 1.8, maxWidth: '540px', margin: '0 auto 48px' }}
          className="font-body"
        >
          Next-generation lubricant technology built for those who demand nothing less than extraordinary performance.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
          className="hero-cta"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-premium"
          >
            Discover More
            <ArrowRight size={16} style={{ marginLeft: '10px' }} />
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-outline"
          >
            Our Story
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}
        className="hero-scroll"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            borderRadius: '50px',
            background: 'var(--badge-bg)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <span style={{ color: 'var(--text-dim)', fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase' }} className="font-accent">Scroll</span>
          <ChevronDown size={14} style={{ color: 'var(--gold-text)', opacity: 0.6 }} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes oilShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.4; }
          90% { opacity: 0.2; }
          100% { transform: translateY(-100vh) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 50}px); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
