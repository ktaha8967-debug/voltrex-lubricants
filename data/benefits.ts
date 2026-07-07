export interface Benefit {
  id: string
  title: string
  description: string
  stat?: string
  statLabel?: string
  icon: string
}

export const benefits: Benefit[] = [
  {
    id: 'engine-protection',
    title: 'Engine Protection',
    description: 'Advanced multi-layer protection system that shields critical engine components from wear, deposits, and corrosion.',
    stat: '99.7%',
    statLabel: 'Protection Rate',
    icon: 'Shield',
  },
  {
    id: 'fuel-efficiency',
    title: 'Fuel Efficiency',
    description: 'Optimized friction reduction technology that translates to measurable fuel savings over extended drain intervals.',
    stat: '+15%',
    statLabel: 'Fuel Savings',
    icon: 'Fuel',
  },
  {
    id: 'engine-life',
    title: 'Extended Engine Life',
    description: 'Premium formulation that dramatically extends engine component lifespan, reducing maintenance costs.',
    stat: '2X',
    statLabel: 'Engine Lifespan',
    icon: 'Clock',
  },
  {
    id: 'heat-resistance',
    title: 'Extreme Heat Resistance',
    description: 'ThermoGuard formula maintains complete stability at temperatures exceeding 250°C under extreme conditions.',
    stat: '250°C+',
    statLabel: 'Heat Tolerance',
    icon: 'Thermometer',
  },
  {
    id: 'cold-start',
    title: 'Cold Start Protection',
    description: 'Cryo Protection technology ensures instant lubrication at temperatures as low as -40°C for Arctic conditions.',
    stat: '-40°C',
    statLabel: 'Cold Performance',
    icon: 'Snowflake',
  },
  {
    id: 'quality',
    title: 'Premium Quality',
    description: 'Every batch undergoes rigorous testing exceeding industry standards, ensuring consistent premium quality.',
    stat: '100%',
    statLabel: 'Quality Tested',
    icon: 'Award',
  },
  {
    id: 'oem-standards',
    title: 'OEM Standards',
    description: 'Meeting and exceeding Original Equipment Manufacturer specifications for all major global automotive brands.',
    stat: '200+',
    statLabel: 'OEM Approvals',
    icon: 'CheckCircle',
  },
  {
    id: 'certification',
    title: 'International Testing',
    description: 'Certified by API, ACEA, ILSAC, and major international automotive organizations for proven performance.',
    stat: '50+',
    statLabel: 'Certifications',
    icon: 'FileCheck',
  },
]
