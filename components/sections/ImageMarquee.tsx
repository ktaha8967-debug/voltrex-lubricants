'use client'

import { motion } from 'framer-motion'

const images = [
  { url: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500&q=80', alt: 'Engine Components' },
  { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&q=80', alt: 'Industrial Machinery' },
  { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80', alt: 'Manufacturing' },
  { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&q=80', alt: 'Luxury Sports Car' },
  { url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=500&q=80', alt: 'Laboratory' },
  { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=80', alt: 'Construction' },
  { url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500&q=80', alt: 'Classic Car' },
  { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&q=80', alt: 'Marine' },
  { url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&q=80', alt: 'Innovation' },
  { url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&q=80', alt: 'Logistics' },
]

export function ImageMarquee() {
  return (
    <div style={{ padding: '48px 0', background: 'var(--bg)', overflow: 'hidden' }}>
      {/* Top Row */}
      <div style={{ position: 'relative', marginBottom: '16px' }}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: '16px' }}
        >
          {[...images, ...images].map((img, index) => (
            <div
              key={`top-${index}`}
              className="neo-card-sm"
              style={{
                flexShrink: 0,
                width: '288px',
                height: '192px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundImage: `url('${img.url}')`,
                  transition: 'transform 0.7s',
                }}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Row - Reverse */}
      <div style={{ position: 'relative' }}>
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: '16px' }}
        >
          {[...images.reverse(), ...images.reverse()].map((img, index) => (
            <div
              key={`bottom-${index}`}
              className="neo-card-sm"
              style={{
                flexShrink: 0,
                width: '256px',
                height: '176px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundImage: `url('${img.url}')`,
                }}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
