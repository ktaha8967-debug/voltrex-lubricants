'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Loader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 6 + 2
      })
    }, 60)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => setLoading(false), 400)
      return () => clearTimeout(timer)
    }
  }, [progress])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'var(--bg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Ambient glow */}
          <div style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />

          {/* Scene */}
          <div style={{ position: 'relative', width: '140px', height: '200px' }}>

            {/* TILTED BOTTLE */}
            <motion.div
              animate={{ rotate: [-15, -20, -15] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: '0',
                left: '50%',
                marginLeft: '-25px',
                transformOrigin: 'bottom center',
                zIndex: 3,
              }}
            >
              <svg width="50" height="78" viewBox="0 0 50 78">
                <defs>
                  <linearGradient id="bBody" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1A1A2A" />
                    <stop offset="50%" stopColor="#141420" />
                    <stop offset="100%" stopColor="#0F0F1A" />
                  </linearGradient>
                  <linearGradient id="bCap" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E8C84A" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#B8941F" />
                  </linearGradient>
                </defs>
                {/* Cap */}
                <rect x="18" y="0" width="14" height="10" rx="2" fill="url(#bCap)" />
                <rect x="18" y="0" width="14" height="3" rx="1" fill="rgba(255,255,255,0.2)" />
                {/* Neck */}
                <rect x="20" y="10" width="10" height="8" fill="url(#bBody)" />
                {/* Body */}
                <path d="M20 18 L16 26 L16 62 C16 67 19 72 25 72 C31 72 34 67 34 62 L34 26 L30 18 Z" fill="url(#bBody)" stroke="rgba(212,175,55,0.12)" strokeWidth="0.5" />
                {/* Label */}
                <rect x="18" y="30" width="14" height="24" rx="2" fill="rgba(212,175,55,0.08)" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />
                <text x="25" y="42" textAnchor="middle" fill="#D4AF37" fontSize="7" fontWeight="700" fontFamily="Manrope,sans-serif">V</text>
                <line x1="20" y1="46" x2="30" y2="46" stroke="rgba(212,175,55,0.25)" strokeWidth="0.5" />
                <text x="25" y="51" textAnchor="middle" fill="rgba(212,175,55,0.5)" fontSize="3.5" fontFamily="Space Grotesk,sans-serif">VOLTREX</text>
                {/* Shine */}
                <path d="M19 28 L19 58" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" strokeLinecap="round" />
                {/* Oil level inside bottle — goes down as progress increases */}
                <rect x="17" y={30 + (progress / 100) * 38} width="16" height={40 - (progress / 100) * 38} fill="rgba(212,175,55,0.18)" rx="1" />
              </svg>
            </motion.div>

            {/* FALLING DROPS — 3 drops in loop */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={`drop-${i}`}
                animate={{ y: [52, 155], opacity: [1, 1, 0.5, 0], scale: [1, 0.6] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2, ease: [0.45, 0, 0.85, 1] }}
                style={{ position: 'absolute', left: '50%', marginLeft: '-5px', top: '0', zIndex: 2 }}
              >
                <svg width="10" height="14" viewBox="0 0 10 14">
                  <path d="M5 0.5 C5 0.5, 0.5 6, 0.5 9 C0.5 11.5, 2.5 13.5, 5 13.5 C7.5 13.5, 9.5 11.5, 9.5 9 C9.5 6, 5 0.5, 5 0.5Z" fill="#D4AF37" opacity="0.9" />
                </svg>
              </motion.div>
            ))}

            {/* SPLASH ripples */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={`splash-${i}`}
                animate={{ scale: [0, 1.5, 0], opacity: [0, 0.4, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: 0.6 + i * 0.2, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  bottom: '42px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '18px',
                  height: '5px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(212,175,55,0.3), transparent)',
                }}
              />
            ))}

            {/* PROGRESS BAR */}
            <div style={{ position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)', width: '100px' }}>
              <div style={{
                width: '100px',
                height: '3px',
                borderRadius: '3px',
                background: 'var(--glass-inset)',
                border: '1px solid var(--border-subtle)',
                overflow: 'hidden',
                boxShadow: 'inset 1px 1px 3px var(--neo-inset-dark), inset -1px -1px 3px var(--neo-inset-light)',
              }}>
                <div style={{
                  height: '100%',
                  borderRadius: '3px',
                  background: 'linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light))',
                  boxShadow: '0 0 8px rgba(212,175,55,0.35)',
                  width: `${Math.min(progress, 100)}%`,
                  transition: 'width 0.15s ease-out',
                }} />
              </div>
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '9px', letterSpacing: '2px' }}>
                  {Math.min(Math.round(progress), 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ textAlign: 'center', marginTop: '36px' }}
          >
            <span className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '12px', fontWeight: 700, letterSpacing: '4px', display: 'block' }}>VOLTREX</span>
            <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '7px', letterSpacing: '3px' }}>LUBRICANTS</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
