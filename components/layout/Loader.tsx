'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Loader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100
        const remaining = 100 - prev
        const step = Math.min(remaining, Math.random() * 5 + 2)
        return Math.min(prev + step, 100)
      })
    }, 70)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  // Clear interval + dismiss when done
  useEffect(() => {
    if (progress >= 100 && intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
      const timer = setTimeout(() => setLoading(false), 700)
      return () => clearTimeout(timer)
    }
  }, [progress])

  const p = Math.min(Math.round(progress), 100)
  // Bottle oil fill: fills from bottom up
  const fillHeight = (p / 100) * 58
  const fillY = 96 - fillHeight

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#0A0A12',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0px',
          }}
        >
          {/* Ambient glow */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }} />

          {/* === TILTED BOTTLE === */}
          <motion.div
            animate={{ rotate: [-12, -18, -12] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              transformOrigin: 'bottom center',
              zIndex: 3,
              marginBottom: '-8px',
            }}
          >
            <svg width="70" height="110" viewBox="0 0 70 110">
              <defs>
                <linearGradient id="bBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E1E30" />
                  <stop offset="50%" stopColor="#161625" />
                  <stop offset="100%" stopColor="#0F0F1A" />
                </linearGradient>
                <linearGradient id="bCap" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E8C84A" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#B8941F" />
                </linearGradient>
                <linearGradient id="oilLvl" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(232,200,74,0.4)" />
                  <stop offset="100%" stopColor="rgba(184,148,31,0.2)" />
                </linearGradient>
                <clipPath id="bClip">
                  <path d="M26 26 L18 40 L18 88 C18 98 26 104 35 104 C44 104 52 98 52 88 L52 40 L44 26 Z" />
                </clipPath>
              </defs>

              {/* Cap */}
              <rect x="24" y="0" width="22" height="14" rx="3" fill="url(#bCap)" />
              <rect x="24" y="0" width="22" height="4" rx="2" fill="rgba(255,255,255,0.25)" />

              {/* Neck */}
              <rect x="27" y="14" width="16" height="12" fill="url(#bBody)" stroke="rgba(212,175,55,0.08)" strokeWidth="0.5" />

              {/* Body */}
              <path d="M26 26 L18 40 L18 88 C18 98 26 104 35 104 C44 104 52 98 52 88 L52 40 L44 26 Z" fill="url(#bBody)" stroke="rgba(212,175,55,0.1)" strokeWidth="0.5" />

              {/* Oil fill — clipped inside bottle */}
              <g clipPath="url(#bClip)">
                <rect x="16" y={fillY} width="38" height={fillHeight + 4} rx="2" fill="url(#oilLvl)" />
                {p > 0 && (
                  <ellipse cx="35" cy={fillY + 1} rx="18" ry="2.5" fill="rgba(232,200,74,0.25)" />
                )}
              </g>

              {/* Label */}
              <rect x="22" y="44" width="26" height="34" rx="3" fill="rgba(212,175,55,0.06)" stroke="rgba(212,175,55,0.12)" strokeWidth="0.5" />
              <rect x="28" y="48" width="14" height="14" rx="2" fill="none" stroke="rgba(212,175,55,0.25)" strokeWidth="0.8" />
              <text x="35" y="58" textAnchor="middle" fill="#D4AF37" fontSize="9" fontWeight="700" fontFamily="Manrope,sans-serif">V</text>
              <line x1="23" y1="67" x2="47" y2="67" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />
              <text x="35" y="74" textAnchor="middle" fill="rgba(212,175,55,0.4)" fontSize="4.5" fontFamily="Space Grotesk,sans-serif" letterSpacing="1">VOLTREX</text>

              {/* Shine */}
              <path d="M23 38 L23 86" stroke="rgba(255,255,255,0.04)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* === FALLING DROPS (between bottle and progress ring) === */}
          <div style={{ position: 'relative', width: '60px', height: '48px', margin: '0 auto' }}>
            {/* 3 drops staggered */}
            {[0, 1, 2].map((i) => (
              <FallingDrop key={i} delay={i * 0.3} />
            ))}
            {/* Splash ripples at the bottom (landing zone) */}
            {[0, 1, 2].map((i) => (
              <SplashRipple key={`s-${i}`} delay={0.3 + i * 0.3} />
            ))}
          </div>

          {/* === CIRCULAR PROGRESS RING === */}
          <div style={{ position: 'relative', marginTop: '4px' }}>
            <svg width="68" height="68" viewBox="0 0 68 68">
              <circle cx="34" cy="34" r="30" fill="none" stroke="rgba(212,175,55,0.08)" strokeWidth="3" />
              <motion.circle
                cx="34" cy="34" r="30"
                fill="none"
                stroke="url(#pGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 30}
                animate={{ strokeDashoffset: 2 * Math.PI * 30 * (1 - p / 100) }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                transform="rotate(-90 34 34)"
              />
              <defs>
                <linearGradient id="pGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B8941F" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#E8C84A" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '14px', fontWeight: 600 }}>
                {p}%
              </span>
            </div>
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{ textAlign: 'center', marginTop: '20px' }}
          >
            <span className="font-heading" style={{ color: '#F8F8F8', fontSize: '14px', fontWeight: 700, letterSpacing: '5px', display: 'block' }}>VOLTREX</span>
            <span className="font-accent" style={{ color: 'rgba(201,205,210,0.4)', fontSize: '8px', letterSpacing: '4px' }}>LUBRICANTS</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* === Oil drop falling with gravity === */
function FallingDrop({ delay }: { delay: number }) {
  return (
    <motion.div
      style={{ position: 'absolute', left: '50%', marginLeft: '-5px', top: '0' }}
      initial={{ y: -4, opacity: 0, scaleY: 0.7 }}
      animate={{
        y: [0, 12, 28, 42, 48],
        opacity: [0, 1, 1, 0.8, 0],
        scaleY: [0.7, 1.1, 1, 0.9, 0.5],
        scaleX: [1, 0.9, 1, 1.1, 1.5],
      }}
      transition={{
        duration: 0.65,
        repeat: Infinity,
        delay,
        ease: [0.2, 0, 1, 1],
        times: [0, 0.15, 0.45, 0.8, 1],
      }}
    >
      <svg width="10" height="14" viewBox="0 0 10 14">
        <defs>
          <radialGradient id={`dg${delay}`} cx="35%" cy="35%">
            <stop offset="0%" stopColor="#E8C84A" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B8941F" />
          </radialGradient>
        </defs>
        <path d="M5 0.5 C5 0.5, 0.5 6, 0.5 9.5 C0.5 12, 2.5 13.5, 5 13.5 C7.5 13.5, 9.5 12, 9.5 9.5 C9.5 6, 5 0.5, 5 0.5Z" fill={`url(#dg${delay})`} />
        <ellipse cx="3.8" cy="9" rx="1.2" ry="1.8" fill="rgba(255,255,255,0.18)" />
      </svg>
    </motion.div>
  )
}

/* === Splash ripple + upward particles === */
function SplashRipple({ delay }: { delay: number }) {
  return (
    <div style={{ position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)' }}>
      {/* Ring ripple */}
      <motion.div
        animate={{ scale: [0, 2, 2.5], opacity: [0, 0.45, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, delay, ease: 'easeOut' }}
        style={{
          width: '16px', height: '6px', borderRadius: '50%',
          border: '1.5px solid rgba(212,175,55,0.4)',
          position: 'absolute', left: '50%', top: '0',
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Second ring */}
      <motion.div
        animate={{ scale: [0, 1.5, 2], opacity: [0, 0.3, 0] }}
        transition={{ duration: 0.7, repeat: Infinity, delay: delay + 0.15, ease: 'easeOut' }}
        style={{
          width: '12px', height: '4px', borderRadius: '50%',
          border: '1px solid rgba(212,175,55,0.25)',
          position: 'absolute', left: '50%', top: '0',
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Center dot */}
      <motion.div
        animate={{ scale: [0, 1.3, 0], opacity: [0, 0.8, 0] }}
        transition={{ duration: 0.4, repeat: Infinity, delay, ease: 'easeOut' }}
        style={{
          width: '5px', height: '5px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,200,74,0.6), transparent)',
          position: 'absolute', left: '50%', top: '0',
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Splash particles shooting up */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -(6 + i * 4), -(10 + i * 3)],
            x: [(i - 1) * 4, (i - 1) * 8],
            opacity: [0, 0.7, 0],
            scale: [0.4, 1, 0],
          }}
          transition={{ duration: 0.45, repeat: Infinity, delay: delay + 0.02, ease: 'easeOut' }}
          style={{
            width: '2.5px', height: '2.5px', borderRadius: '50%',
            background: '#D4AF37',
            position: 'absolute', left: '50%', top: '-1px',
          }}
        />
      ))}
    </div>
  )
}
