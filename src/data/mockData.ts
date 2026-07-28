import { Listing, ExtraService, UserProfile, Booking, ContactMessage } from '../types';

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'usr_admin',
    username: 'admin',
    fullName: 'System Administrator',
    email: 'admin@autostay.com',
    phone: '+250 788 555 019',
    avatar: '',
    role: 'admin',
    joinedAt: '2025-01-10',
    idNumber: '1199580045231089',
    address: 'Kigali City Center, Rwanda'
  },
  {
    id: 'usr_1',
    username: 'sarah_j',
    fullName: 'Sarah Jenkins',
    email: 'sarah.jenkins@example.com',
    phone: '+250 788 849 221',
    avatar: '',
    role: 'user',
    joinedAt: '2025-03-15',
    driverLicense: 'DL-RWA-9842104',
    idNumber: '1199880012345678',
    address: 'KG 14 Ave, Nyarutarama, Kigali',
    contactHistory: [
      {
        id: 'msg_1',
        userId: 'usr_1',
        userName: 'Sarah Jenkins',
        userEmail: 'sarah.jenkins@example.com',
        subject: 'Inquiry about Villa Oceanview check-in time',
        message: 'Hello! I noticed the check-in is listed at 3 PM. Would it be possible to arrange an early check-in around 1 PM for our booking on July 30th?',
        date: '2026-07-20 14:32',
        status: 'replied',
        replyNote: 'Approved for 1 PM early check-in. Keycode will be dispatched via SMS.'
      }
    ]
  },
  {
    id: 'usr_2',
    username: 'michael_chen',
    fullName: 'Michael Chen',
    email: 'm.chen@techventure.io',
    phone: '+250 788 902 118',
    avatar: '',
    role: 'user',
    joinedAt: '2025-05-20',
    driverLicense: 'DL-RWA-4482091',
    idNumber: '1199770087654321',
    address: 'KG 9 Ave, Gacuriro, Kigali',
    contactHistory: [
      {
        id: 'msg_2',
        userId: 'usr_2',
        userName: 'Michael Chen',
        userEmail: 'm.chen@techventure.io',
        subject: 'Porsche 911 GT3 RS Chauffeur Add-on',
        message: 'Hi team, can I add a dedicated private driver option for the Porsche rental or is it strictly self-drive?',
        date: '2026-07-24 09:15',
        status: 'read'
      }
    ]
  },
  {
    id: 'usr_3',
    username: 'elena_rodriguez',
    fullName: 'Elena Rodriguez',
    email: 'elena.rodriguez@designstudio.com',
    phone: '+250 788 774 883',
    avatar: '',
    role: 'user',
    joinedAt: '2025-08-01',
    driverLicense: 'DL-RWA-7729103',
    idNumber: '1199660098765432',
    address: 'KG 501 St, Kimihurura, Kigali',
    contactHistory: []
  }
];

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'list_car_1',
    type: 'car',
    title: 'Porsche 911 Carrera S Convertible',
    description: 'Experience pure thrill behind the wheel of this twin-turbo Porsche 911 Carrera S. Styled in classic Guard Red with premium full leather interior, Bose Surround Sound, and active sports exhaust system.',
    pricePerDay: 450000,
    location: 'Nyarutarama, Kigali',
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.96,
    reviewsCount: 38,
    carSpecs: {
      brand: 'Porsche',
      model: '911 Carrera S',
      year: 2024,
      transmission: 'Automatic',
      seats: 4,
      fuelType: 'Gasoline',
      features: ['PDK 8-Speed', 'Sports Chrono Package', 'GPS Navigation', 'Bose Surround', 'Apple CarPlay', 'Leather Heated Seats']
    },
    createdAt: '2025-01-15',
    featured: true
  },
  {
    id: 'list_house_1',
    type: 'house',
    title: 'Villa Oceanview Horizon Resort',
    description: 'An architectural masterpiece perched directly on Lake Kivu cliffside with panoramic water vistas. Features a zero-edge heated infinity pool, outdoor lounge with fire pit, private wine cellar, and master suite.',
    pricePerDay: 1850000,
    location: 'Rubavu, Lake Kivu',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.99,
    reviewsCount: 42,
    houseSpecs: {
      propertyType: 'Villa',
      bedrooms: 5,
      bathrooms: 6,
      maxGuests: 10,
      sqft: 6800,
      amenities: ['Infinity Pool', 'Hot Tub', 'Lakefront Access', 'Private Chef Kitchen', 'Home Theater', 'High-Speed Starlink', 'EV Charger']
    },
    createdAt: '2025-01-20',
    featured: true
  },
  {
    id: 'list_car_2',
    type: 'car',
    title: 'Lamborghini Huracán EVO Spyder',
    description: 'Hear the roar of the naturally aspirated V10 engine delivering 630 horsepower. Dressed in Grigio Lynx with Verde Scandal brake calipers and forged wheels. Guaranteed head-turner.',
    pricePerDay: 1200000,
    location: 'Kigali Heights, Kigali',
    images: [
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.92,
    reviewsCount: 27,
    carSpecs: {
      brand: 'Lamborghini',
      model: 'Huracán EVO Spyder',
      year: 2023,
      transmission: 'Automatic',
      seats: 2,
      fuelType: 'Gasoline',
      features: ['5.2L V10 Engine', 'All-Wheel Drive', 'Convertible Soft Top', 'LDF Dual Clutch', 'Sports Telemetry']
    },
    createdAt: '2025-02-01',
    featured: true
  },
  {
    id: 'list_house_2',
    type: 'house',
    title: 'Modernist Glass House & Botanical Garden',
    description: 'Set amidst 2 acres of lush tropical landscaping in Kimihurura. Contemporary architectural home featuring floor-to-ceiling glass, floating minimalist staircases, saltwater lap pool, and indoor spa pavilion.',
    pricePerDay: 1350000,
    location: 'Kimihurura, Kigali',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.95,
    reviewsCount: 31,
    houseSpecs: {
      propertyType: 'Mansion',
      bedrooms: 4,
      bathrooms: 5,
      maxGuests: 8,
      sqft: 5200,
      amenities: ['Saltwater Pool', 'Outdoor Kitchen', 'Spa & Sauna', 'Gated Security', 'Sonos Audio System', 'Garden Pavilion']
    },
    createdAt: '2025-02-12'
  },
  {
    id: 'list_car_3',
    type: 'car',
    title: 'Tesla Cybertruck Cyberbeast Tri-Motor',
    description: 'Futuristic ultra-hard stainless steel exoskeleton with 845 horsepower, 0-60 in 2.6 seconds, and armor glass. Fitted with full self-driving capability, air suspension, and premium executive seats.',
    pricePerDay: 580000,
    location: 'Gacuriro, Kigali',
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.88,
    reviewsCount: 19,
    carSpecs: {
      brand: 'Tesla',
      model: 'Cybertruck Cyberbeast',
      year: 2024,
      transmission: 'Automatic',
      seats: 5,
      fuelType: 'Electric',
      features: ['Tri-Motor All-Wheel', 'Full Self Driving', 'Vault Bed Cover', '18.5-inch Touchscreen', 'Steer-by-Wire']
    },
    createdAt: '2025-03-05'
  },
  {
    id: 'list_house_3',
    type: 'house',
    title: 'Alpine Summit Chalet Estate',
    description: 'Exclusive luxury timber chalet overlooking Musanze Volcanoes mountain range. Handcrafted stone fireplace, outdoor hot tub, heated gear room, custom bar, and panoramic volcanic scenery.',
    pricePerDay: 2200000,
    location: 'Musanze, Volcanoes National Park',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.98,
    reviewsCount: 54,
    houseSpecs: {
      propertyType: 'Chalet',
      bedrooms: 6,
      bathrooms: 7,
      maxGuests: 12,
      sqft: 7500,
      amenities: ['Volcano Views', 'Cedar Hot Tub', 'Stone Fireplace', 'Wine Cellar', 'Heated Floors', 'Helipad Access']
    },
    createdAt: '2025-03-18'
  },
  {
    id: 'list_car_4',
    type: 'car',
    title: 'Mercedes-Maybach S 580 V8 AWD',
    description: 'The pinnacle of luxury sedan comfort. Two-tone obsidian black and diamond white exterior with executive rear reclining seats, champagne cooler, calf rest massagers, and Burmester 4D sound.',
    pricePerDay: 750000,
    location: 'Kiyovu, Kigali',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 4.97,
    reviewsCount: 22,
    carSpecs: {
      brand: 'Mercedes-Benz',
      model: 'Maybach S 580',
      year: 2024,
      transmission: 'Automatic',
      seats: 4,
      fuelType: 'Hybrid',
      features: ['Executive Rear Seats', 'Champagne Fridge', 'Burmester 4D Sound', 'Soft-Close Doors', 'Night Vision Assist']
    },
    createdAt: '2025-04-01'
  },
  {
    id: 'list_house_4',
    type: 'house',
    title: 'Sky Penthouse Skydeck Residence',
    description: 'Ultra-luxurious duplex penthouse in Central Kigali. Private elevator entry, 360-degree skyline vistas of Kigali hills, and wrap-around terrace with plunge pool.',
    pricePerDay: 2800000,
    location: 'Kigali City Center',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=1200'
    ],
    isAvailable: true,
    rating: 5.0,
    reviewsCount: 18,
    houseSpecs: {
      propertyType: 'Penthouse',
      bedrooms: 3,
      bathrooms: 4,
      maxGuests: 6,
      sqft: 4500,
      amenities: ['Skyline View', 'Private Skydeck Pool', '24/7 Security', 'Private Elevator', 'Chef Kitchen', 'Helipad Access']
    },
    createdAt: '2025-04-10'
  }
];

export const INITIAL_SERVICES: ExtraService[] = [
  {
    id: 'srv_1',
    title: 'Private Chauffeur Service',
    description: 'Professional uniformed driver available on-demand or full day for seamless city transit, airport pickups, and VIP mobility.',
    price: 180000,
    priceUnit: 'per_day',
    iconName: 'UserCheck',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800',
    isAvailable: true,
    category: 'Transportation'
  },
  {
    id: 'srv_2',
    title: 'Michelin-Star Private Chef Experience',
    description: 'Custom multi-course dining prepared in your rented villa by a certified top chef, including gourmet local and international ingredients.',
    price: 350000,
    priceUnit: 'per_booking',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    isAvailable: true,
    category: 'Dining & Hospitality'
  },
  {
    id: 'srv_3',
    title: 'Kigali Airport VIP Escort & Transfer',
    description: 'Tarmac airport greeting, baggage assistance, priority customs clearance, and executive vehicle transfer directly to your location.',
    price: 250000,
    priceUnit: 'per_booking',
    iconName: 'Award',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800',
    isAvailable: true,
    category: 'Transportation'
  },
  {
    id: 'srv_4',
    title: 'Daily Housekeeping & Turndown Concierge',
    description: 'Meticulous daily cleaning service, fresh linens refresh, floral arrangements, and evening turndown service.',
    price: 120000,
    priceUnit: 'per_day',
    iconName: 'Shield',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    isAvailable: true,
    category: 'Home Care'
  },
  {
    id: 'srv_5',
    title: 'Lake Kivu Boat Charter & Sunset Cruise',
    description: 'Exclusive luxury motor yacht charter with captain, crew, complimentary champagne, and island stops.',
    price: 1200000,
    priceUnit: 'per_booking',
    iconName: 'Anchor',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=800',
    isAvailable: true,
    category: 'Experiences'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'INV-2026-8812',
    userId: 'usr_1',
    userName: 'Sarah Jenkins',
    userEmail: 'sarah.jenkins@example.com',
    userPhone: '+250 788 849 221',
    idNumber: '1199880012345678',
    listingId: 'list_house_1',
    listingType: 'house',
    itemTitle: 'Villa Oceanview Horizon Resort',
    itemImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200',
    location: 'Rubavu, Lake Kivu',
    startDate: '2026-07-30',
    endDate: '2026-08-03',
    totalDays: 4,
    dailyRate: 1850000,
    selectedServices: [
      { serviceId: 'srv_2', title: 'Michelin-Star Private Chef Experience', price: 350000, priceUnit: 'per_booking' },
      { serviceId: 'srv_4', title: 'Daily Housekeeping & Turndown Concierge', price: 120000, priceUnit: 'per_day' }
    ],
    subtotal: 8230000,
    serviceFee: 411500,
    tax: 658400,
    totalPrice: 9299900,
    paymentMethod: 'card',
    paymentLast4: '5678',
    status: 'pending_payment',
    paymentConfirmed: false,
    receiptPermitted: false,
    bookingDate: '2026-07-20 14:30',
    notes: 'Requested early check-in at 1 PM if possible.'
  },
  {
    id: 'INV-2026-7419',
    userId: 'usr_2',
    userName: 'Michael Chen',
    userEmail: 'm.chen@techventure.io',
    userPhone: '+250 788 902 118',
    idNumber: '1199770087654321',
    listingId: 'list_car_1',
    listingType: 'car',
    itemTitle: 'Porsche 911 Carrera S Convertible',
    itemImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
    location: 'Nyarutarama, Kigali',
    startDate: '2026-07-28',
    endDate: '2026-07-31',
    totalDays: 3,
    dailyRate: 450000,
    selectedServices: [
      { serviceId: 'srv_1', title: 'Private Chauffeur Service', price: 180000, priceUnit: 'per_day' }
    ],
    subtotal: 1890000,
    serviceFee: 94500,
    tax: 151200,
    totalPrice: 2135700,
    paymentMethod: 'card',
    paymentLast4: '4321',
    status: 'confirmed',
    paymentConfirmed: true,
    receiptPermitted: true,
    bookingDate: '2026-07-24 09:10',
    notes: 'Vehicle pickup arranged at Kigali International Airport.'
  },
  {
    id: 'INV-2026-6204',
    userId: 'usr_3',
    userName: 'Elena Rodriguez',
    userEmail: 'elena.rodriguez@designstudio.com',
    userPhone: '+250 788 774 883',
    idNumber: '1199660098765432',
    listingId: 'list_house_2',
    listingType: 'house',
    itemTitle: 'Modernist Glass House & Botanical Garden',
    itemImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    location: 'Kimihurura, Kigali',
    startDate: '2026-07-10',
    endDate: '2026-07-14',
    totalDays: 4,
    dailyRate: 1350000,
    selectedServices: [],
    subtotal: 5400000,
    serviceFee: 270000,
    tax: 432000,
    totalPrice: 6102000,
    paymentMethod: 'card',
    paymentLast4: '5432',
    status: 'completed',
    paymentConfirmed: true,
    receiptPermitted: true,
    bookingDate: '2026-07-01 11:20'
  }
];

export const PRESET_IMAGE_GALLERY = {
  cars: [
    { title: 'Porsche 911 Guard Red', url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Lamborghini Huracán Spyder', url: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Ferrari F8 Tributo Red', url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Mercedes-Maybach Luxury', url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Tesla Cyberbeast Metallic', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Range Rover SV Autobiography', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Rolls-Royce Phantom White', url: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&q=80&w=1200' }
  ],
  houses: [
    { title: 'Villa Malibu Cliffside', url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Modern Glass Architecture', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Alpine Chalet Estate', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Sky Penthouse Manhattan', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Mediterranean Pool Residence', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200' },
    { title: 'Tropical Oasis Villa', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200' }
  ]
};
