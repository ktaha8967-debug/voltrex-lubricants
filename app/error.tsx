'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0A12',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Plus Jakarta Sans, sans-serif',
      padding: '24px',
    }}>
      <h2 style={{ color: '#F8F8F8', fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}>
        Something went wrong
      </h2>
      <p style={{ color: 'rgba(201,205,210,0.5)', fontSize: '14px', marginBottom: '24px' }}>
        {error.message || 'An unexpected error occurred'}
      </p>
      <button
        onClick={reset}
        style={{
          padding: '12px 28px',
          background: 'linear-gradient(135deg, #D4AF37, #E8C84A)',
          color: '#0A0A12',
          border: 'none',
          borderRadius: '12px',
          fontWeight: 600,
          fontSize: '13px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        Try Again
      </button>
    </div>
  )
}
