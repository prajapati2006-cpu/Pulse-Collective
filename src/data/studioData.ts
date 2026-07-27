export interface ClassTypeInfo {
  id: string;
  name: string;
  intensity: 'High Intensity' | 'Low Impact' | 'Medium Intensity';
  vibe: string;
  tags: string[];
  duration: string;
  calories: string;
  description: string;
  instructors: string[];
  photos: string[];
}

export interface ClassSlot {
  id: string;
  classTypeId: string;
  className: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  time: string;
  instructorName: string;
  instructorAvatar: string;
  spotsLeft: number;
  maxSpots: number;
  studioRoom: string;
  intensity: string;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  instagram: string;
  avatar: string;
  bio: string;
}

export interface CommunityPost {
  id: string;
  type: 'photo' | 'quote';
  image?: string;
  quote?: string;
  author?: string;
  role?: string;
  likes?: number;
  tag?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  tagline: string;
  features: string[];
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'beginner' | 'booking' | 'amenities';
}

export const STUDIO_CONFIG = {
  studioName: "Pulse Collective",
  tagline: "Sweat Together. Glow Forever.",
  city: "Noida, Uttar Pradesh",
  foundedYear: "2021",
  membersCount: "2,400+",
  classesPerWeek: "65+",
  instructorsCount: "18",
  phone: "9876543210",
  whatsapp: "919876543210",
  email: "hello@pulsecollective.in",
  address: "3rd Floor, DLF Mall of India, Sector 18, Noida 201301",
  landmark: "2 Min Walk from Sector 18 Metro Station (Blue Line)",
  instagram: "@pulsecollective",
  founderName: "Kavya Bhatt",
  formspreeId: "pulse-collective-demo",
  amenities: [
    "Dyson Hair Care & Vanity Stations",
    "Rain Showers & Premium Towel Service",
    "Infrared Recovery Sauna Access",
    "Complimentary Post-Workout Protein Smoothies on Fridays",
    "Validated Parking at DLF Mall of India"
  ]
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: "What if I'm a complete beginner or haven't worked out in years?",
    answer: "You're in the right place! Over 40% of our members started as complete beginners. Our instructors provide personalized regressions and option modifications during every single class format so you can move safely at your own pace.",
    category: 'beginner'
  },
  {
    id: 'faq-2',
    question: "Can I bring a friend to my Free Trial Class?",
    answer: "Yes! Fitness is always better together. Check the 'Bring a Friend Free' option when booking your trial, or share your booking link with them so you can get assigned adjacent spots in class.",
    category: 'booking'
  },
  {
    id: 'faq-3',
    question: "What should I wear and bring to my first class?",
    answer: "Wear comfortable athletic clothing and supportive sneakers (grippy socks for Reformer Pilates). We provide sanitized mats, heart-rate monitors, and fresh chilled towels free of charge.",
    category: 'beginner'
  },
  {
    id: 'faq-4',
    question: "Where do I park at DLF Mall of India?",
    answer: "Park in Zone B or Zone C parking at DLF Mall of India. Take the central elevator directly to the 3rd Floor. We validate 2 hours of free parking for all active class attendees.",
    category: 'amenities'
  },
  {
    id: 'faq-5',
    question: "Are there locker rooms, showers, and vanity amenities?",
    answer: "Yes! Our luxury locker rooms feature secure digital keyless lockers, rain showers, organic botanical bath products, and Dyson Airwrap vanity stations so you can head straight to work or dinner post-sweat.",
    category: 'amenities'
  }
];

export const CLASS_TYPES: ClassTypeInfo[] = [
  {
    id: 'hiit-circuit',
    name: 'HIIT Circuit',
    intensity: 'High Intensity',
    vibe: 'High Energy • Cardio & Strength',
    tags: ['High Intensity', 'Cardio Blast', 'Fast Paced'],
    duration: '45 mins',
    calories: '550-700 kcal',
    description: 'Tabata-inspired interval stations blending dumbells, kettlebells, and bodyweight plyometrics under neon UV lights and bumping beat drops.',
    instructors: ['Kavya Bhatt', 'Rohan Verma', 'Ananya Roy'],
    photos: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'dance-cardio',
    name: 'Dance Cardio',
    intensity: 'High Intensity',
    vibe: 'Fun • Rhythm & Euphoria',
    tags: ['Beginner Friendly', 'Cardio Blast', 'Music Driven'],
    duration: '50 mins',
    calories: '450-600 kcal',
    description: 'Choreographed hip-hop, Afrobeats, and commercial pop grooves. Zero experience required — just bring your highest energy and smile.',
    instructors: ['Tanya Sharma', 'Simran Gill'],
    photos: [
      'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508215885820-4585e56135c8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'power-yoga',
    name: 'Power Yoga',
    intensity: 'Medium Intensity',
    vibe: 'Mindful Strength • Deep Stretch',
    tags: ['Low Impact', 'Core & Balance', 'Flexibility'],
    duration: '60 mins',
    calories: '300-400 kcal',
    description: 'Dynamic Vinyasa flow synchronized with ambient deep house. Builds lean muscular stability while restoring full-body movement range.',
    instructors: ['Kabir Mehta', 'Kavya Bhatt'],
    photos: [
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'reformer-pilates',
    name: 'Reformer Pilates',
    intensity: 'Low Impact',
    vibe: 'Precision • Core Alignment',
    tags: ['Low Impact', 'Core & Sculpt', 'Postural Alignment'],
    duration: '50 mins',
    calories: '350-480 kcal',
    description: 'Custom Allegro 2 Reformer springwork focusing on micro-targeted muscle engagement, core stabilization, and elongated posture.',
    instructors: ['Ananya Roy', 'Priya Sethi'],
    photos: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'boxing-fit',
    name: 'Boxing Fit',
    intensity: 'High Intensity',
    vibe: 'Explosive • Heavy Bag & Beats',
    tags: ['High Intensity', 'Stress Relief', 'Explosive Power'],
    duration: '45 mins',
    calories: '600-750 kcal',
    description: 'Aqua-bag combinations layered over HIIT bodyweight intervals. Wrap your hands, release the week stress, and punch out your power.',
    instructors: ['Rohan Verma', 'Vikram Singh'],
    photos: [
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'strength-sculpt',
    name: 'Strength Sculpt',
    intensity: 'Medium Intensity',
    vibe: 'Hypertrophy • Form & Tension',
    tags: ['Strength Building', 'Tone & Define', 'All Levels'],
    duration: '50 mins',
    calories: '400-550 kcal',
    description: 'Barbell & dumbbell resistance training focused on progressive overload, aesthetic muscle definition, and flawless lifting mechanics.',
    instructors: ['Vikram Singh', 'Kabir Mehta'],
    photos: [
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'kavya-bhatt',
    name: 'Kavya Bhatt',
    role: 'Founder & Head Coach',
    specialty: 'HIIT & Power Vinyasa',
    instagram: '@kavyabhatt_fit',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Ex-competitive track sprinter turned boutique studio founder. Passionate about empowering high-vibe group energy.'
  },
  {
    id: 'rohan-verma',
    name: 'Rohan Verma',
    role: 'Master Trainer',
    specialty: 'Boxing & Explosive HIIT',
    instagram: '@rohan_boxfit',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Certified conditioning specialist bringing fight-camp intensity and playlist-matched footwork.'
  },
  {
    id: 'tanya-sharma',
    name: 'Tanya Sharma',
    role: 'Lead Dance Instructor',
    specialty: 'Dance Cardio & Rhythm',
    instagram: '@tanya_pulsemoves',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    bio: 'Professional choreographer on a mission to turn workout sessions into unforgettable dance parties.'
  },
  {
    id: 'ananya-roy',
    name: 'Ananya Roy',
    role: 'Pilates Specialist',
    specialty: 'Reformer & Core Balance',
    instagram: '@ananya_pilates',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
    bio: 'STOTT-certified Reformer instructor focused on posture enhancement and sculpted core endurance.'
  },
  {
    id: 'kabir-mehta',
    name: 'Kabir Mehta',
    role: 'Movement Coach',
    specialty: 'Power Yoga & Sculpt',
    instagram: '@kabirmehta_flow',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Fusing traditional breathwork with athletic strength building for deep mind-body recalibration.'
  },
  {
    id: 'vikram-singh',
    name: 'Vikram Singh',
    role: 'Strength Coach',
    specialty: 'Strength Sculpt & Conditioning',
    instagram: '@vikram_ironpulse',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    bio: 'Biomechanics nerd ensuring every weight drop and barbell lift is executed with surgical precision.'
  }
];

export const SCHEDULE_SLOTS: ClassSlot[] = [
  // Monday
  { id: 'm1', classTypeId: 'hiit-circuit', className: 'HIIT Circuit', day: 'Mon', time: '07:00 AM', instructorName: 'Kavya Bhatt', instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', spotsLeft: 3, maxSpots: 16, studioRoom: 'Studio A (Neon Vault)', intensity: 'High' },
  { id: 'm2', classTypeId: 'reformer-pilates', className: 'Reformer Pilates', day: 'Mon', time: '08:30 AM', instructorName: 'Ananya Roy', instructorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80', spotsLeft: 1, maxSpots: 10, studioRoom: 'Reformer Lab', intensity: 'Low Impact' },
  { id: 'm3', classTypeId: 'dance-cardio', className: 'Dance Cardio', day: 'Mon', time: '06:00 PM', instructorName: 'Tanya Sharma', instructorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', spotsLeft: 5, maxSpots: 20, studioRoom: 'Main Stage', intensity: 'High' },
  { id: 'm4', classTypeId: 'boxing-fit', className: 'Boxing Fit', day: 'Mon', time: '07:30 PM', instructorName: 'Rohan Verma', instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 15, studioRoom: 'Strike Zone', intensity: 'High' },

  // Tuesday
  { id: 't1', classTypeId: 'power-yoga', className: 'Power Yoga', day: 'Tue', time: '07:00 AM', instructorName: 'Kabir Mehta', instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', spotsLeft: 6, maxSpots: 18, studioRoom: 'Zen Loft', intensity: 'Medium' },
  { id: 't2', classTypeId: 'strength-sculpt', className: 'Strength Sculpt', day: 'Tue', time: '09:00 AM', instructorName: 'Vikram Singh', instructorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80', spotsLeft: 4, maxSpots: 14, studioRoom: 'Iron Studio', intensity: 'Medium' },
  { id: 't3', classTypeId: 'hiit-circuit', className: 'HIIT Circuit', day: 'Tue', time: '05:30 PM', instructorName: 'Rohan Verma', instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 16, studioRoom: 'Studio A (Neon Vault)', intensity: 'High' },
  { id: 't4', classTypeId: 'reformer-pilates', className: 'Reformer Pilates', day: 'Tue', time: '07:00 PM', instructorName: 'Ananya Roy', instructorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80', spotsLeft: 0, maxSpots: 10, studioRoom: 'Reformer Lab', intensity: 'Low Impact' },

  // Wednesday
  { id: 'w1', classTypeId: 'dance-cardio', className: 'Dance Cardio', day: 'Wed', time: '07:00 AM', instructorName: 'Tanya Sharma', instructorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', spotsLeft: 4, maxSpots: 20, studioRoom: 'Main Stage', intensity: 'High' },
  { id: 'w2', classTypeId: 'boxing-fit', className: 'Boxing Fit', day: 'Wed', time: '08:30 AM', instructorName: 'Rohan Verma', instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', spotsLeft: 3, maxSpots: 15, studioRoom: 'Strike Zone', intensity: 'High' },
  { id: 'w3', classTypeId: 'power-yoga', className: 'Power Yoga', day: 'Wed', time: '06:00 PM', instructorName: 'Kavya Bhatt', instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', spotsLeft: 7, maxSpots: 18, studioRoom: 'Zen Loft', intensity: 'Medium' },
  { id: 'w4', classTypeId: 'hiit-circuit', className: 'HIIT Circuit', day: 'Wed', time: '07:30 PM', instructorName: 'Kavya Bhatt', instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 16, studioRoom: 'Studio A (Neon Vault)', intensity: 'High' },

  // Thursday
  { id: 'th1', classTypeId: 'reformer-pilates', className: 'Reformer Pilates', day: 'Thu', time: '07:00 AM', instructorName: 'Ananya Roy', instructorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 10, studioRoom: 'Reformer Lab', intensity: 'Low Impact' },
  { id: 'th2', classTypeId: 'strength-sculpt', className: 'Strength Sculpt', day: 'Thu', time: '08:30 AM', instructorName: 'Vikram Singh', instructorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80', spotsLeft: 5, maxSpots: 14, studioRoom: 'Iron Studio', intensity: 'Medium' },
  { id: 'th3', classTypeId: 'boxing-fit', className: 'Boxing Fit', day: 'Thu', time: '06:00 PM', instructorName: 'Rohan Verma', instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', spotsLeft: 1, maxSpots: 15, studioRoom: 'Strike Zone', intensity: 'High' },
  { id: 'th4', classTypeId: 'dance-cardio', className: 'Dance Cardio', day: 'Thu', time: '07:15 PM', instructorName: 'Tanya Sharma', instructorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', spotsLeft: 4, maxSpots: 20, studioRoom: 'Main Stage', intensity: 'High' },

  // Friday
  { id: 'f1', classTypeId: 'hiit-circuit', className: 'HIIT Circuit', day: 'Fri', time: '07:00 AM', instructorName: 'Kavya Bhatt', instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', spotsLeft: 3, maxSpots: 16, studioRoom: 'Studio A (Neon Vault)', intensity: 'High' },
  { id: 'f2', classTypeId: 'power-yoga', className: 'Power Yoga', day: 'Fri', time: '09:00 AM', instructorName: 'Kabir Mehta', instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', spotsLeft: 8, maxSpots: 18, studioRoom: 'Zen Loft', intensity: 'Medium' },
  { id: 'f3', classTypeId: 'dance-cardio', className: 'Dance Cardio', day: 'Fri', time: '06:00 PM', instructorName: 'Tanya Sharma', instructorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 20, studioRoom: 'Main Stage', intensity: 'High' },

  // Saturday
  { id: 's1', classTypeId: 'hiit-circuit', className: 'HIIT Circuit', day: 'Sat', time: '08:00 AM', instructorName: 'Kavya Bhatt', instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', spotsLeft: 1, maxSpots: 16, studioRoom: 'Studio A (Neon Vault)', intensity: 'High' },
  { id: 's2', classTypeId: 'reformer-pilates', className: 'Reformer Pilates', day: 'Sat', time: '09:30 AM', instructorName: 'Ananya Roy', instructorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 10, studioRoom: 'Reformer Lab', intensity: 'Low Impact' },
  { id: 's3', classTypeId: 'boxing-fit', className: 'Boxing Fit', day: 'Sat', time: '11:00 AM', instructorName: 'Rohan Verma', instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', spotsLeft: 4, maxSpots: 15, studioRoom: 'Strike Zone', intensity: 'High' },
  { id: 's4', classTypeId: 'dance-cardio', className: 'Dance Cardio', day: 'Sat', time: '05:00 PM', instructorName: 'Tanya Sharma', instructorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', spotsLeft: 3, maxSpots: 20, studioRoom: 'Main Stage', intensity: 'High' },

  // Sunday
  { id: 'su1', classTypeId: 'power-yoga', className: 'Power Yoga', day: 'Sun', time: '08:30 AM', instructorName: 'Kabir Mehta', instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', spotsLeft: 5, maxSpots: 18, studioRoom: 'Zen Loft', intensity: 'Medium' },
  { id: 'su2', classTypeId: 'strength-sculpt', className: 'Strength Sculpt', day: 'Sun', time: '10:00 AM', instructorName: 'Vikram Singh', instructorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80', spotsLeft: 3, maxSpots: 14, studioRoom: 'Iron Studio', intensity: 'Medium' },
  { id: 'su3', classTypeId: 'hiit-circuit', className: 'HIIT Circuit', day: 'Sun', time: '11:30 AM', instructorName: 'Kavya Bhatt', instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', spotsLeft: 2, maxSpots: 16, studioRoom: 'Studio A (Neon Vault)', intensity: 'High' },
];

export const HERO_MOSAIC_IMAGES: string[] = [
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1508215885820-4585e56135c8?auto=format&fit=crop&w=600&q=80'
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'cp1',
    type: 'photo',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=700&q=80',
    likes: 342,
    tag: '#PulseHIIT'
  },
  {
    id: 'cp2',
    type: 'quote',
    quote: "I used to hate the gym. Now I look forward to 6am HIIT with Kavya!",
    author: "Neha R.",
    role: "Member since 2022",
    tag: "HIIT Circuit"
  },
  {
    id: 'cp3',
    type: 'photo',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=700&q=80',
    likes: 518,
    tag: '#FridayDanceParty'
  },
  {
    id: 'cp4',
    type: 'quote',
    quote: "The community here is the reason I've stuck with my workout routine for 2 years straight.",
    author: "Arjun P.",
    role: "Member since 2021",
    tag: "Boxing Fit"
  },
  {
    id: 'cp5',
    type: 'photo',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=700&q=80',
    likes: 429,
    tag: '#ZenLoftFlow'
  },
  {
    id: 'cp6',
    type: 'quote',
    quote: "Reformer Pilates completely transformed my posture and back pain. Ananya is a genius!",
    author: "Rhea Kapoor",
    role: "Member since 2023",
    tag: "Reformer Pilates"
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'drop-in',
    name: 'DROP-IN PASS',
    monthlyPrice: 999,
    annualPrice: 850,
    tagline: 'Perfect for flexibility & trying us out',
    features: [
      '1 Class Pass valid for 14 days',
      'Full access to studio amenities & locker rooms',
      'Mat & towel rental included',
      'Book up to 7 days in advance'
    ],
    ctaText: 'Choose Pass'
  },
  {
    id: 'unlimited',
    name: 'UNLIMITED COLLECTIVE',
    monthlyPrice: 5999,
    annualPrice: 4799,
    popular: true,
    tagline: 'Our signature all-access membership',
    features: [
      'Unlimited classes across all 6 formats',
      '14-day advance class priority booking',
      '2 Guest Passes per month included',
      '15% discount on all Pulse Merch',
      'Free Smoothie Bar upgrade on Fridays'
    ],
    ctaText: 'Choose Plan'
  },
  {
    id: 'founding-member',
    name: 'FOUNDING MEMBER',
    monthlyPrice: 7999,
    annualPrice: 6399,
    tagline: 'VIP access for dedicated fitness lovers',
    features: [
      'Unlimited classes + 1-on-1 monthly assessment',
      '30-day VIP priority booking window',
      'Exclusive Pulse Studio Welcome Merch Kit (Shirt + Bottle)',
      'Unlimited Guest Passes (1 guest per class)',
      'Free Reformer Pilates reservation rights'
    ],
    ctaText: 'Become Founding Member'
  }
];
