export interface Activity {
  id: string;
  name: string;
  category: 'Inflatables' | 'Pro' | 'Leisure';
  duration: string;
  capacity: string;
  description: string;
  requirements: string[];
  image: string;
}

export const ACTIVITIES: Activity[] = [
  {
    id: 'crazy-sofa',
    name: 'Crazy Sofa',
    category: 'Inflatables',
    duration: '15 min',
    capacity: '2-8 Persons',
    description: 'The ultimate group ride! Bumpy, splashy, and incredibly fun as you stay seated on our giant inflatable sofa.',
    requirements: ['Life Jacket Mandatory', 'Safe for all ages', 'Hold on tight'],
    image: 'https://picsum.photos/seed/sofa/800/600'
  },
  {
    id: 'crazy-ufo',
    name: 'Crazy UFO',
    category: 'Inflatables',
    duration: '15 min',
    capacity: '2-6 Persons',
    description: 'Spin and slide across the water on our aerodynamic UFO inflatable. An out-of-this-world experience!',
    requirements: ['High-speed fun', 'Life Jacket Mandatory', 'Hold on tight'],
    image: 'https://picsum.photos/seed/ufo/800/600'
  },
  {
    id: 'screamers',
    name: 'Screamers',
    category: 'Inflatables',
    duration: '15 min',
    capacity: '2-4 Persons',
    description: 'Designed for speed and excitement. Only for those who love to scream with joy on the waves!',
    requirements: ['Fast-paced action', 'Safety Gear Provided', 'Hold on tight'],
    image: 'https://picsum.photos/seed/scream/800/600'
  },
  {
    id: 'ringos',
    name: 'Ringos',
    category: 'Inflatables',
    duration: '15 min',
    capacity: '1-2 Persons',
    description: 'Classic inflatable fun. Feel every wave as you bounce and skip across the water in your own tube.',
    requirements: ['Life Jacket Mandatory', 'Great for pairs', 'Water confidence'],
    image: 'https://picsum.photos/seed/ringo/800/600'
  },
  {
    id: 'solos',
    name: 'Solos',
    category: 'Inflatables',
    duration: '15 min',
    capacity: '1 Person',
    description: 'Face the waves alone! A challenging and exciting solo inflatable experience.',
    requirements: ['1 Person only', 'Good balance recommended', 'Life Jacket Mandatory'],
    image: 'https://picsum.photos/seed/solo/800/600'
  },
  {
    id: 'jet-ski',
    name: 'Jet Ski',
    category: 'Pro',
    duration: '20 / 30 / 60 min',
    capacity: '1-2 Persons',
    description: 'Master the waves on our powerful Jet Skis. High speed, high performance, and total freedom.',
    requirements: ['Age: 18+', 'Basic Swimming', 'Life Jacket Mandatory'],
    image: 'https://picsum.photos/seed/jetski/800/600'
  },
  {
    id: 'parasailing',
    name: 'Parasailing',
    category: 'Leisure',
    duration: '10-12 min flight',
    capacity: '1-3 Persons',
    description: 'Enjoy the silence of the sky. Soar high above the coast for a panoramic view of the crystal blue sea.',
    requirements: ['Weight limits apply', 'Safe for all ages', 'No skill required'],
    image: 'https://picsum.photos/seed/parasail/800/600'
  },
  {
    id: 'pedal-boat',
    name: 'Pedal Boat',
    category: 'Leisure',
    duration: '1 Hour',
    capacity: '2-4 Persons',
    description: 'Relax and glide at your own pace. Perfect for families wanting a calm exploration of the shore.',
    requirements: ['Great for kids', 'Sun protection recommended', 'Life Jacket Mandatory'],
    image: 'https://picsum.photos/seed/pedal/800/600'
  },
  {
    id: 'waterski',
    name: 'Waterski',
    category: 'Pro',
    duration: '20 / 30 min',
    capacity: '1 Person',
    description: 'The ultimate pro watersport. Our expert boat drivers provide the perfect wake for your ski session.',
    requirements: ['Skill required', 'Life Jacket Mandatory', 'Safety Equipment Provided'],
    image: 'https://picsum.photos/seed/waterski/800/600'
  },
  {
    id: 'wakeboard',
    name: 'Wakeboard',
    category: 'Pro',
    duration: '20 / 30 min',
    capacity: '1 Person',
    description: 'Carve the waves and catch some air. Ideal for those looking to master tricks and maneuvers.',
    requirements: ['Good physical condition', 'Life Jacket Mandatory', 'Helmet Provided'],
    image: 'https://picsum.photos/seed/wakeboard/800/600'
  }
];

export const CATEGORIES = [
  { id: 'Inflatables', description: 'Bumpy and splashy group fun for everyone.' },
  { id: 'Pro', description: 'High-performance sports for the experienced.' },
  { id: 'Leisure', description: 'Relaxing and panoramic sea experiences.' }
];

export const FAQS = [];
