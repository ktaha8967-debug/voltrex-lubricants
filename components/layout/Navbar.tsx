'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/lib/theme-context'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Technology', href: '#technology' },
    { name: 'Applications', href: '#applications' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed',
          top: scrolled ? '12px' : '0',
          left: scrolled ? '12px' : '0',
          right: scrolled ? '12px' : '0',
          zIndex: 50,
          padding: scrolled ? '12px 0' : '20px 0',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          ...(scrolled ? {
            background: 'var(--glass-bg-strong)',
            backdropFilter: 'blur(30px) saturate(1.3)',
            WebkitBackdropFilter: 'blur(30px) saturate(1.3)',
            borderRadius: '18px',
            border: '1px solid var(--glass-border)',
            boxShadow: '8px 8px 20px var(--neo-shadow-dark), -8px -8px 20px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.04), 0 0 40px rgba(0,0,0,0.2)',
          } : {}),
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: '38px',
              height: '38px',
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.04)',
            }}>
              <span className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '16px', fontWeight: 700 }}>V</span>
            </div>
            <div>
              <span className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 700, letterSpacing: '2px', display: 'block' }}>VOLTREX</span>
              <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '8px', letterSpacing: '3px' }}>LUBRICANTS</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="desktop-nav">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-accent"
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  fontWeight: 500,
                  padding: '8px 14px',
                  borderRadius: '10px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--gold-text)'
                  e.currentTarget.style.background = 'rgba(212,175,55,0.06)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {link.name}
              </a>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a href="#contact" className="neo-btn-gold" style={{ padding: '10px 22px', fontSize: '11px', borderRadius: '12px', marginLeft: '6px' }}>
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="mobile-menu-btn-group">
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              style={{ width: '38px', height: '38px' }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                display: 'none',
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                color: 'var(--gold-text)',
                cursor: 'pointer',
                padding: '10px',
                boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
              }}
              className="mobile-menu-btn"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 40,
              background: 'var(--glass-bg-strong)',
              backdropFilter: 'blur(40px) saturate(1.3)',
              WebkitBackdropFilter: 'blur(40px) saturate(1.3)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="font-heading"
                style={{
                  color: 'var(--text-primary)',
                  fontSize: '28px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  padding: '12px 40px',
                  borderRadius: '16px',
                  transition: 'all 0.3s ease',
                }}
                whileHover={{ color: 'var(--gold-text)', scale: 1.02 }}
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .mobile-menu-btn-group { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn-group { display: none !important; }
        }
      `}</style>
    </>
  )
}
