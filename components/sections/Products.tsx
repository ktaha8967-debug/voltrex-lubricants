'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { products } from '@/data/products'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function Products() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section ref={sectionRef} id="products" style={{ padding: '140px 0', background: 'var(--bg)' }} className="section-pad">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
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
              Our Products
            </p>
          </div>
          <h2 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>
            Premium <span className="text-gradient-gold">Formulations</span>
          </h2>
          <p className="font-body" style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
            Engineered for those who refuse to compromise. Each product delivers uncompromising protection and performance.
          </p>
        </motion.div>

        {/* Products Grid — neumorphic cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {products.slice(0, 9).map((product, index) => (
            <Link key={product.id} href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="neo-card"
              style={{ padding: '32px', cursor: 'pointer', height: '100%' }}
            >
              {/* Product Visual — neumorphic bottle */}
              <div style={{ height: '170px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', position: 'relative' }}>
                {/* Gold Glow */}
                <div style={{ position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', background: `radial-gradient(circle, ${product.color}18, transparent)`, filter: 'blur(25px)' }} />
                
                {/* Bottle — neumorphic */}
                <div style={{ position: 'relative', width: '56px', height: '130px' }}>
                  {/* Cap — neumorphic inset */}
                  <div style={{
                    width: '22px',
                    height: '12px',
                    margin: '0 auto',
                    background: 'linear-gradient(180deg, var(--gold-light), var(--gold), var(--gold-dark))',
                    borderRadius: '4px 4px 2px 2px',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '2px 2px 6px var(--neo-shadow-dark), -2px -2px 6px var(--neo-shadow-light)',
                  }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
                  </div>
                  {/* Neck */}
                  <div style={{ width: '12px', height: '14px', margin: '0 auto', background: 'var(--glass-bg)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', boxShadow: 'inset 2px 2px 4px var(--neo-inset-dark)' }} />
                  {/* Body — neumorphic */}
                  <div style={{
                    width: '48px',
                    height: '100px',
                    margin: '0 auto',
                    background: 'linear-gradient(180deg, var(--surface), var(--bg-alt))',
                    borderRadius: '0 0 8px 8px',
                    border: '1px solid var(--border)',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light)',
                  }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)' }} />
                    {/* Label — neumorphic inset */}
                    <div style={{
                      position: 'absolute',
                      inset: '8px',
                      background: 'var(--bg-alt)',
                      borderRadius: '4px',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '6px',
                      boxShadow: 'inset 2px 2px 4px var(--neo-inset-dark), inset -2px -2px 4px var(--neo-inset-light)',
                    }}>
                      <div style={{
                        width: '18px',
                        height: '18px',
                        border: '1.5px solid var(--gold)',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '3px',
                      }}>
                        <span className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '9px', fontWeight: 700 }}>V</span>
                      </div>
                      <span className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '5px', fontWeight: 700, letterSpacing: '1px' }}>VOLTREX</span>
                      <div style={{ width: '100%', height: '1px', background: 'var(--border)', margin: '3px 0' }} />
                      <div style={{ background: `${product.color}18`, padding: '1px 5px', borderRadius: '2px' }}>
                        <span style={{ color: product.color, fontSize: '4.5px', fontWeight: 600, letterSpacing: '0.5px' }}>{product.viscosity || 'PRO'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <p className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 500 }}>
                {product.category}
              </p>
              <h3 className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>
                {product.name}
              </h3>
              <p className="font-body" style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.6, marginBottom: '16px' }}>
                {product.description}
              </p>
              
              {/* Specs — glass inset pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                {product.specs.slice(0, 2).map((spec) => (
                  <span key={spec} style={{
                    color: 'var(--text-dim)',
                    fontSize: '10px',
                    padding: '4px 10px',
                    background: 'var(--glass-inset)',
                    backdropFilter: 'blur(6px)',
                    WebkitBackdropFilter: 'blur(6px)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: 'inset 2px 2px 4px var(--neo-inset-dark), inset -2px -2px 4px var(--neo-inset-light)',
                  }}>
                    {spec}
                  </span>
                ))}
              </div>

              {/* Link */}
              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 500 }} className="font-accent">
                Learn More <ArrowRight size={11} style={{ marginLeft: '6px' }} />
              </div>
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
