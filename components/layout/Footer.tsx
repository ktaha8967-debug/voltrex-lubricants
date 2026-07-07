'use client'

export function Footer() {
  return (
    <footer style={{
      background: 'var(--footer-bg)',
      borderTop: '1px solid var(--footer-border)',
      padding: '80px 0 40px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '60px' }}>
          
          {/* Brand — glass logo */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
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
                boxShadow: '4px 4px 10px var(--neo-shadow-dark), -4px -4px 10px var(--neo-shadow-light), inset 0 1px 0 rgba(255,255,255,0.03)',
              }}>
                <span className="font-heading" style={{ color: 'var(--gold-text)', fontSize: '16px', fontWeight: 700 }}>V</span>
              </div>
              <div>
                <span className="font-heading" style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 700, letterSpacing: '2px', display: 'block' }}>VOLTREX</span>
                <span className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '9px', letterSpacing: '3px' }}>LUBRICANTS</span>
              </div>
            </div>
            <p className="font-body" style={{ color: 'var(--text-dim)', fontSize: '13px', lineHeight: 1.7, maxWidth: '260px' }}>
              Premium lubricant technology engineered for those who demand excellence.
            </p>
          </div>

          {/* Products — neumorphic inset list */}
          <div>
            <h4 className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '20px', fontWeight: 600 }}>Products</h4>
            {['Engine Oil', 'Racing Oil', 'Diesel Oil', 'Industrial', 'Marine'].map((item) => (
              <p key={item} className="font-body" style={{
                color: 'var(--text-dim)',
                fontSize: '13px',
                marginBottom: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                padding: '6px 12px',
                borderRadius: '8px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--gold-text)'
                e.currentTarget.style.background = 'rgba(212,175,55,0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-dim)'
                e.currentTarget.style.background = 'transparent'
              }}
              >{item}</p>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '20px', fontWeight: 600 }}>Company</h4>
            {['About', 'Technology', 'Quality', 'Careers', 'Contact'].map((item) => (
              <p key={item} className="font-body" style={{
                color: 'var(--text-dim)',
                fontSize: '13px',
                marginBottom: '10px',
                cursor: 'pointer',
                padding: '6px 12px',
                borderRadius: '8px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--gold-text)'
                e.currentTarget.style.background = 'rgba(212,175,55,0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-dim)'
                e.currentTarget.style.background = 'transparent'
              }}
              >{item}</p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-accent" style={{ color: 'var(--gold-text)', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '20px', fontWeight: 600 }}>Contact</h4>
            <p className="font-body" style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '10px' }}>Dubai, UAE</p>
            <p className="font-body" style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '10px' }}>info@voltrex.com</p>
          </div>
        </div>

        {/* Bottom bar — glass inset */}
        <div style={{
          background: 'var(--glass-inset)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRadius: '14px',
          padding: '18px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          boxShadow: 'inset 3px 3px 8px var(--neo-inset-dark), inset -3px -3px 8px var(--neo-inset-light)',
          border: '1px solid var(--border-subtle)',
        }}>
          <p className="font-accent" style={{ color: 'var(--text-dim)', fontSize: '11px' }}>
            &copy; 2024 Voltrex Lubricants. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <span key={item} className="font-accent" style={{
                color: 'var(--text-dim)',
                fontSize: '11px',
                cursor: 'pointer',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold-text)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-dim)' }}
              >{item}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
