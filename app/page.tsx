'use client'

import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Products } from '@/components/sections/Products'
import { VideoBreak } from '@/components/sections/VideoBreak'
import { Technology } from '@/components/sections/Technology'
import { WhyVoltrex } from '@/components/sections/WhyVoltrex'
import { Applications } from '@/components/sections/Applications'
import { Quality } from '@/components/sections/Quality'
import { GlobalPresence } from '@/components/sections/GlobalPresence'
import { Gallery } from '@/components/sections/Gallery'
import { Testimonials } from '@/components/sections/Testimonials'
import { Contact } from '@/components/sections/Contact'

export default function Home() {
  return (
    <main style={{ background: 'var(--bg)' }}>
      <Hero />
      <About />
      <Products />
      
      <VideoBreak
        title="Precision Engineering"
        subtitle="Advanced Manufacturing"
        imageUrl="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=85"
      />
      
      <Technology />
      <WhyVoltrex />
      
      <VideoBreak
        title="Uncompromising Quality"
        subtitle="Every Drop Matters"
        imageUrl="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1920&q=85"
      />
      
      <Applications />
      <Quality />
      
      <VideoBreak
        title="Built For Performance"
        subtitle="Tested Beyond Limits"
        imageUrl="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=85"
      />
      
      <GlobalPresence />
      <Gallery />
      <Testimonials />
      <Contact />
    </main>
  )
}
