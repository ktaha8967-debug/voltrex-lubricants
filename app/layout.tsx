import type { Metadata } from 'next'
import { Manrope, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { ThemeProvider } from '@/lib/theme-context'
import { Loader } from '@/components/layout/Loader'
import { CustomCursor } from '@/components/layout/CustomCursor'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Voltrex Lubricants | Engineered for Excellence',
  description: 'Voltrex Lubricants - A world-class premium lubricant manufacturer. Engineering excellence through innovation, performance, and quality.',
  keywords: 'lubricants, engine oil, synthetic oil, industrial lubricants, premium quality, automotive',
  openGraph: {
    title: 'Voltrex Lubricants | Engineered for Excellence',
    description: 'A world-class premium lubricant manufacturer',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark" className={`${manrope.variable} ${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body antialiased">
        <ThemeProvider>
          <Loader />
          <CustomCursor />
          <SmoothScroll>
            <div className="noise-overlay" />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  )
}
