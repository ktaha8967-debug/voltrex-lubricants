'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const trailRef = useRef<HTMLDivElement>(null)

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  const trailConfig = { damping: 35, stiffness: 200, mass: 0.8 }
  const trailX = useSpring(cursorX, trailConfig)
  const trailY = useSpring(cursorY, trailConfig)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const down = () => setClicking(true)
    const up = () => setClicking(false)

    const overInteractive = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-hover') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        setHovering(true)
      }
    }

    const leaveInteractive = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-hover') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        setHovering(false)
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseover', overInteractive)
    document.addEventListener('mouseout', leaveInteractive)

    // Hide default cursor
    document.body.style.cursor = 'none'
    document.documentElement.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseover', overInteractive)
      document.removeEventListener('mouseout', leaveInteractive)
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Trail / outer ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 99998,
        }}
      >
        <motion.div
          animate={{
            width: hovering ? 50 : 32,
            height: hovering ? 50 : 32,
            opacity: hovering ? 0.6 : 0.3,
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{
            borderRadius: '50%',
            border: '1.5px solid var(--gold)',
            boxShadow: hovering
              ? '0 0 20px rgba(212,175,55,0.2), inset 0 0 10px rgba(212,175,55,0.05)'
              : '0 0 8px rgba(212,175,55,0.1)',
          }}
        />
      </motion.div>

      {/* Main oil drop cursor */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 99998,
        }}
      >
        <motion.div
          animate={{
            scale: clicking ? 0.7 : hovering ? 1.2 : 1,
          }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <svg width="20" height="26" viewBox="0 0 20 26" style={{ filter: 'drop-shadow(0 2px 6px rgba(212,175,55,0.4))' }}>
            <defs>
              <linearGradient id="oilCursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E8C84A" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#B8941F" />
              </linearGradient>
            </defs>
            {/* Oil drop shape */}
            <path
              d="M10 1 C10 1, 1.5 11, 1.5 16 C1.5 21, 5 25, 10 25 C15 25, 18.5 21, 18.5 16 C18.5 11, 10 1, 10 1Z"
              fill="url(#oilCursorGrad)"
              opacity="0.9"
            />
            {/* Shine */}
            <path
              d="M6.5 6 C6.5 6, 5 11, 5 15"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            {/* Inner glow dot */}
            <circle cx="10" cy="17" r="3" fill="rgba(255,255,255,0.08)" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Small dot center */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 99998,
        }}
      >
        <motion.div
          animate={{
            scale: clicking ? 0 : 1,
            opacity: hovering ? 0 : 0.7,
          }}
          transition={{ duration: 0.15 }}
          style={{
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#D4AF37',
            boxShadow: '0 0 6px rgba(212,175,55,0.5)',
          }}
        />
      </motion.div>
    </>
  )
}
