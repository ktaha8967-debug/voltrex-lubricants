'use client'

import { use, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, Shield, Zap, Target, Package, Clock, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { products } from '@/data/products'

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = useMemo(() => products.find((p) => p.id === id), [id])

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '32px', fontWeight: 800, marginBottom: '16px' }}>Product Not Found</h1>
          <Link href="/#products" className="neo-btn-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 28px', fontSize: '13px' }}>
            <ArrowLeft size={16} /> Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const p = product
  const fillHeight = 58

  return (
    <main style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '100px' }}>
      {/* Back Button */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '40px' }}>
        <Link
          href="/#products"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            color: 'var(--text-secondary)', fontSize: '13px', textDecoration: 'none',
            padding: '10px 20px', borderRadius: '12px',
            background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold-text)'; e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--glass-border)' }}
        >
          <ArrowLeft size={14} /> Back to Products
        </Link>
      </div>

      {/* Hero Section */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }} className="about-split">
          {/* Product Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="neo-card-lg"
            style={{ padding: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px', position: 'relative', overflow: 'hidden' }}
          >
            {/* Background glow */}
            <div style={{
              position: 'absolute', width: '200px', height: '200px', borderRadius: '50%',
              background: `radial-gradient(circle, ${p.color}20, transparent)`,
              filter: 'blur(40px)',
            }} />

            {/* SVG Bottle */}
            <svg width="90" height="160" viewBox="0 0 90 160" style={{ position: 'relative', zIndex: 1 }}>
              <defs>
                <linearGradient id="pBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E1E30" />
                  <stop offset="50%" stopColor="#161625" />
                  <stop offset="100%" stopColor="#0F0F1A" />
                </linearGradient>
                <linearGradient id="pCap" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={p.color} />
                  <stop offset="100%" stopColor={p.color} stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="pOil" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={`${p.color}55`} />
                  <stop offset="100%" stopColor={`${p.color}25`} />
                </linearGradient>
                <clipPath id="pClip">
                  <path d="M32 32 L22 50 L22 125 C22 138 32 148 45 148 C58 148 68 138 68 125 L68 50 L58 32 Z" />
                </clipPath>
              </defs>

              {/* Cap */}
              <rect x="30" y="0" width="30" height="20" rx="4" fill="url(#pCap)" />
              <rect x="30" y="0" width="30" height="5" rx="3" fill="rgba(255,255,255,0.25)" />

              {/* Neck */}
              <rect x="34" y="20" width="22" height="12" fill="url(#pBody)" stroke={`${p.color}15`} strokeWidth="0.5" />

              {/* Body */}
              <path d="M32 32 L22 50 L22 125 C22 138 32 148 45 148 C58 148 68 138 68 125 L68 50 L58 32 Z" fill="url(#pBody)" stroke={`${p.color}15`} strokeWidth="0.5" />

              {/* Oil fill */}
              <g clipPath="url(#pClip)">
                <rect x="20" y={140 - fillHeight} width="50" height={fillHeight + 8} rx="3" fill="url(#pOil)" />
                <ellipse cx="45" cy={140 - fillHeight + 2} rx="23" ry="3" fill={`${p.color}35`} />
              </g>

              {/* Label */}
              <rect x="26" y="58" width="38" height="48" rx="4" fill={`${p.color}08`} stroke={`${p.color}18`} strokeWidth="0.5" />
              <rect x="34" y="64" width="22" height="22" rx="3" fill="none" stroke={`${p.color}30`} strokeWidth="1" />
              <text x="45" y="80" textAnchor="middle" fill={p.color} fontSize="13" fontWeight="700" fontFamily="Manrope,sans-serif">V</text>
              <line x1="28" y1="92" x2="62" y2="92" stroke={`${p.color}20`} strokeWidth="0.5" />
              <text x="45" y="100" textAnchor="middle" fill={`${p.color}60`} fontSize="5" fontFamily="Space Grotesk,sans-serif" letterSpacing="1.5">VOLTREX</text>

              {/* Shine */}
              <path d="M28 48 L28 120" stroke="rgba(255,255,255,0.04)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Category badge */}
            <div style={{
              display: 'inline-block', marginBottom: '16px', padding: '6px 18px',
              borderRadius: '50px', background: `${p.color}12`, border: `1px solid ${p.color}20`,
            }}>
              <span className="font-accent" style={{ color: p.color, fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 500 }}>
                {p.category}
              </span>
            </div>

            <h1 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '12px' }}>
              {p.name}
            </h1>

            {p.tagline && (
              <p className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '14px', letterSpacing: '2px', marginBottom: '20px', fontWeight: 500 }}>
                {p.tagline}
              </p>
            )}

            <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.8, marginBottom: '28px' }}>
              {p.description}
            </p>

            {/* Viscosity */}
            {p.viscosity && p.viscosity !== '—' && (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '12px 20px', borderRadius: '14px',
                background: 'var(--glass-inset)', border: '1px solid var(--border-subtle)',
                boxShadow: 'inset 3px 3px 8px var(--neo-inset-dark), inset -3px -3px 8px var(--neo-inset-light)',
                marginBottom: '24px',
              }}>
                <Zap size={14} style={{ color: 'var(--gold-text)' }} />
                <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>Viscosity</span>
                <span className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700 }}>{p.viscosity}</span>
              </div>
            )}

            {/* Specs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
              {p.specs.map((spec) => (
                <span key={spec} style={{
                  padding: '6px 14px', borderRadius: '10px',
                  background: 'var(--badge-bg)', border: '1px solid var(--glass-border)',
                  backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                  boxShadow: '3px 3px 8px var(--neo-shadow-dark), -3px -3px 8px var(--neo-shadow-light)',
                }}>
                  <span className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', fontWeight: 500 }}>{spec}</span>
                </span>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/#contact"
              className="neo-btn-gold"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', fontSize: '13px', textDecoration: 'none' }}
            >
              Request Quote <ChevronRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      {p.features && p.features.length > 0 && (
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '12px',
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light)',
              }}>
                <Zap size={16} style={{ color: 'var(--gold-text)' }} />
              </div>
              <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700 }}>Key Features</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
              {p.features.map((feat, i) => (
                <motion.div
                  key={feat}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="neo-card"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}
                >
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                    background: `${p.color}15`, border: `1px solid ${p.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Check size={14} style={{ color: p.color }} />
                  </div>
                  <span className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>{feat}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Benefits Section */}
      {p.benefits && p.benefits.length > 0 && (
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '12px',
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light)',
              }}>
                <Shield size={16} style={{ color: 'var(--gold-text)' }} />
              </div>
              <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700 }}>Benefits</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {p.benefits.map((ben, i) => (
                <motion.div
                  key={ben}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="neo-card-sm"
                  style={{ padding: '24px', textAlign: 'center' }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%', margin: '0 auto 14px',
                    background: `${p.color}12`, border: `1px solid ${p.color}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Target size={16} style={{ color: p.color }} />
                  </div>
                  <span className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>{ben}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Applications + Packaging row */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }} className="contact-grid">
          {/* Applications */}
          {p.applications && p.applications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="neo-card"
              style={{ padding: '36px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <Zap size={16} style={{ color: 'var(--gold-text)' }} />
                <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: 700 }}>Applications</h3>
              </div>
              {p.applications.map((app) => (
                <div key={app} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                  <span className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{app}</span>
                </div>
              ))}
            </motion.div>
          )}

          {/* Packaging & Shelf Life */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="neo-card"
            style={{ padding: '36px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <Package size={16} style={{ color: 'var(--gold-text)' }} />
              <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: 700 }}>Packaging</h3>
            </div>
            {p.packaging && p.packaging.map((pkg) => (
              <div key={pkg} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                <span className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{pkg}</span>
              </div>
            ))}
            {p.shelfLife && (
              <div style={{ marginTop: '24px', padding: '16px', borderRadius: '12px', background: 'var(--glass-inset)', border: '1px solid var(--border-subtle)', boxShadow: 'inset 2px 2px 6px var(--neo-inset-dark), inset -2px -2px 6px var(--neo-inset-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <Clock size={12} style={{ color: 'var(--gold-text)' }} />
                  <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase' }}>Shelf Life</span>
                </div>
                <span className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{p.shelfLife}</span>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Other Products */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 100px' }}>
        <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 700, marginBottom: '32px', textAlign: 'center' }}>
          Other <span className="text-gradient-gold">Products</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
          {products.filter((pp) => pp.id !== p.id).slice(0, 6).map((pp) => (
            <Link
              key={pp.id}
              href={`/products/${pp.id}`}
              className="neo-card"
              style={{ padding: '20px', textDecoration: 'none', display: 'block', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: pp.color, marginBottom: '12px' }} />
              <p className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
                {pp.category}
              </p>
              <h4 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 700 }}>
                {pp.name}
              </h4>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
