export interface Application {
  id: string
  name: string
  description: string
  category: string
  image?: string
}

export const applications: Application[] = [
  {
    id: 'sports-cars',
    name: 'Luxury Sports Cars',
    description: 'High-performance lubricants engineered for exotic and supercar engines requiring maximum precision.',
    category: 'Automotive',
  },
  {
    id: 'passenger-cars',
    name: 'Passenger Cars',
    description: 'Everyday protection for modern sedan and hatchback engines with extended drain intervals.',
    category: 'Automotive',
  },
  {
    id: 'suv',
    name: 'SUV & Crossover',
    description: 'Versatile lubrication solutions for the demanding requirements of modern SUVs and crossovers.',
    category: 'Automotive',
  },
  {
    id: 'heavy-trucks',
    name: 'Heavy Trucks',
    description: 'Commercial-grade protection for long-haul trucking with extreme duty cycle performance.',
    category: 'Commercial',
  },
  {
    id: 'agriculture',
    name: 'Agriculture Machinery',
    description: 'Rural-proven lubricants designed for tractors, harvesters, and agricultural equipment.',
    category: 'Industrial',
  },
  {
    id: 'construction',
    name: 'Construction Equipment',
    description: 'Heavy machinery protection for excavators, loaders, and construction vehicles.',
    category: 'Industrial',
  },
  {
    id: 'mining',
    name: 'Mining Vehicles',
    description: 'Extreme environment lubrication for mining trucks, drills, and processing equipment.',
    category: 'Industrial',
  },
  {
    id: 'marine',
    name: 'Marine Vessels',
    description: 'Corrosion-resistant formulations for marine engines operating in harsh saltwater environments.',
    category: 'Marine',
  },
  {
    id: 'industrial-plants',
    name: 'Industrial Plants',
    description: 'Comprehensive lubrication solutions for manufacturing plants and processing facilities.',
    category: 'Industrial',
  },
  {
    id: 'generators',
    name: 'Power Generators',
    description: 'Reliable protection for standby and continuous-duty power generation equipment.',
    category: 'Industrial',
  },
  {
    id: 'motorcycles',
    name: 'Motorcycles',
    description: 'High-revving performance lubricants for sport, touring, and off-road motorcycles.',
    category: 'Automotive',
  },
]
