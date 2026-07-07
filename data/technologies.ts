export interface Technology {
  id: string
  name: string
  tagline: string
  description: string
  features: string[]
  icon: string
  color: string
}

export const technologies: Technology[] = [
  {
    id: 'nano-shield',
    name: 'Nano Shield Technology',
    tagline: 'Molecular Precision Protection',
    description: 'Proprietary nanoparticle technology that creates an ultra-thin protective layer on engine surfaces, reducing friction by up to 40%.',
    features: ['40% friction reduction', 'Surface bonding', 'Self-healing layer', 'Temperature adaptive'],
    icon: 'Shield',
    color: '#D4AF37',
  },
  {
    id: 'thermoguard',
    name: 'ThermoGuard Formula',
    tagline: 'Extreme Heat Management',
    description: 'Advanced thermal stability formula that maintains viscosity integrity at temperatures exceeding 250°C.',
    features: ['250°C+ stability', 'Thermal breakdown resistance', 'Consistent viscosity', 'Oxidation protection'],
    icon: 'Flame',
    color: '#FF6347',
  },
  {
    id: 'carbonx',
    name: 'CarbonX Molecules',
    tagline: 'Carbon-Based Performance',
    description: 'Revolutionary carbon-based molecular structure that provides exceptional wear protection and energy efficiency.',
    features: ['Carbon lattice structure', 'Energy absorption', 'Wear particle bonding', 'Extended drain intervals'],
    icon: 'Atom',
    color: '#1E90FF',
  },
  {
    id: 'titanium-shield',
    name: 'Titanium Protection Layer',
    tagline: 'Aerospace-Grade Durability',
    description: 'Titanium-infused additive technology that forms a durable protective coating on critical engine components.',
    features: ['Titanium bonding', 'Metal surface coating', 'Impact resistance', 'Corrosion prevention'],
    icon: 'Layers',
    color: '#C9CDD2',
  },
  {
    id: 'smart-molecular',
    name: 'Smart Molecular Stability',
    tagline: 'Adaptive Viscosity Control',
    description: 'Intelligent molecular structure that adapts viscosity in real-time based on engine temperature and load conditions.',
    features: ['Real-time adaptation', 'Load-responsive', 'Temperature sensing', 'Optimized flow'],
    icon: 'Brain',
    color: '#9370DB',
  },
  {
    id: 'ultrawear',
    name: 'UltraWear Shield',
    tagline: 'Zero Compromise Protection',
    description: 'Multi-layer wear protection system that creates an impenetrable barrier between moving engine parts.',
    features: ['Multi-layer protection', 'Boundary lubrication', 'Extreme pressure', 'Component longevity'],
    icon: 'ShieldCheck',
    color: '#32CD32',
  },
  {
    id: 'powerflow',
    name: 'PowerFlow Technology',
    tagline: 'Unrestricted Energy Transfer',
    description: 'Optimized fluid dynamics technology that maximizes oil flow efficiency while maintaining protective film strength.',
    features: ['Optimized flow rate', 'Energy efficiency', 'Reduced drag', 'Cold-start performance'],
    icon: 'Zap',
    color: '#FFD700',
  },
  {
    id: 'cryo-protection',
    name: 'Cryo Protection',
    tagline: 'Arctic Performance Guaranteed',
    description: 'Cryogenic additive package that ensures instant lubrication at temperatures as low as -40°C.',
    features: ['-40°C operation', 'Instant oil flow', 'Cold crank protection', 'Winter performance'],
    icon: 'Snowflake',
    color: '#00BFFF',
  },
  {
    id: 'visco-dynamic',
    name: 'Visco Dynamic Formula',
    tagline: 'Precision Viscosity Engineering',
    description: 'Proprietary viscosity index improver that delivers consistent performance across extreme temperature ranges.',
    features: ['High viscosity index', 'Temperature consistency', 'Shear stability', 'Film strength'],
    icon: 'Droplets',
    color: '#FF69B4',
  },
  {
    id: 'adaptive-lube',
    name: 'Adaptive Lubrication System',
    tagline: 'AI-Enhanced Performance',
    description: 'Next-generation lubrication technology that uses adaptive chemistry to optimize protection in real-time.',
    features: ['Chemical adaptation', 'Self-optimizing', 'Predictive protection', 'Smart molecules'],
    icon: 'Cpu',
    color: '#00CED1',
  },
]
