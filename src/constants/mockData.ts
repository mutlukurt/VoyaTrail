export interface Destination {
  id: string;
  title: string;
  country: string;
  rating: number;
  reviewsCount: string;
  price: number;
  description: string;
  image: any;
  category: string;
  travelers: any[];
}

export interface TourPackage {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
}

export const MOCK_USER = {
  name: 'Maya Carter',
  avatar: require('@/assets/images/avatar-maya.png'),
  membership: 'VoyaTrail Explorer',
  preferences: ['Nature Adventures', 'Mountain Escapes', 'Lake Treks'],
  email: 'maya.carter@voyatrail.com',
  location: 'Vancouver, Canada',
};

export const TRAVELERS_AVATARS = [
  require('@/assets/images/traveler-avatar-1.png'),
  require('@/assets/images/traveler-avatar-2.png'),
  require('@/assets/images/traveler-avatar-3.png'),
];

export const CATEGORIES = [
  'Adventures',
  'Escapes',
  'Culture',
  'Nature',
  'Beaches',
  'Mountains',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'velora-lake',
    title: 'Velora Lake',
    country: 'Canada',
    rating: 4.8,
    reviewsCount: '12k reviews',
    price: 850,
    description: 'Experience the vibrant colors of autumn reflecting off pure glacial lakes, nestled deep in the Canadian Rockies. A dream destination for trekking, canoeing, and spotting majestic wildlife.',
    image: require('@/assets/images/destination-velora-lake.png'),
    category: 'Adventures',
    travelers: TRAVELERS_AVATARS,
  },
  {
    id: 'aurora-pines',
    title: 'Aurora Pines',
    country: 'Norway',
    rating: 4.7,
    reviewsCount: '18k reviews',
    price: 720,
    description: 'A quiet mountain escape surrounded by crystal water, pine forests, and soft northern light. Experience the breathtaking Aurora Borealis right from your wooden cabin deck.',
    image: require('@/assets/images/destination-aurora-pines.png'),
    category: 'Adventures',
    travelers: TRAVELERS_AVATARS,
  },
  {
    id: 'sahara-cove',
    title: 'Sahara Cove',
    country: 'Morocco',
    rating: 4.9,
    reviewsCount: '8k reviews',
    price: 640,
    description: 'A stunning golden sanctuary tucked inside red rock canyons under an endless ocean of desert stars. Navigate ancient trails on camelback and sleep in luxury nomadic glamping retreats.',
    image: require('@/assets/images/destination-sahara-cove.png'),
    category: 'Escapes',
    travelers: TRAVELERS_AVATARS,
  },
  {
    id: 'mist-valley',
    title: 'Mist Valley',
    country: 'Switzerland',
    rating: 4.6,
    reviewsCount: '9.5k reviews',
    price: 790,
    description: 'Unwind amidst blankets of low-hanging clouds and rolling green meadows where time stands absolutely still. A peaceful sanctuary offering crisp Alpine air, organic cheese tastings, and scenic train views.',
    image: require('@/assets/images/destination-mist-valley.png'),
    category: 'Nature',
    travelers: TRAVELERS_AVATARS,
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'sunrise-walk',
    name: 'Sunrise Walk',
    price: 45,
    duration: '2 hours',
    description: 'A guided early morning hike to the best scenic overlook to witness the morning sun paint the landscape.',
  },
  {
    id: 'full-day-escape',
    name: 'Full Day Escape',
    price: 120,
    duration: '8 hours',
    description: 'Complete exploration including lunch, trail permits, equipment rental, and standard guiding services.',
  },
  {
    id: 'private-guide',
    name: 'Private Guide',
    price: 200,
    duration: 'Flexible',
    description: 'An exclusive, tailormade personal guide experience designed around your pace and visual preferences.',
  },
];
