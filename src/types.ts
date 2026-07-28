export type ListingType = 'car' | 'house';

export interface CarSpecs {
  brand: string;
  model: string;
  year: number;
  transmission: 'Automatic' | 'Manual';
  seats: number;
  fuelType: 'Gasoline' | 'Electric' | 'Hybrid' | 'Diesel';
  features: string[];
}

export interface HouseSpecs {
  propertyType: 'Villa' | 'Penthouse' | 'Apartment' | 'Chalet' | 'Mansion';
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  sqft: number;
  amenities: string[];
}

export interface Listing {
  id: string;
  type: ListingType;
  title: string;
  description: string;
  pricePerDay: number;
  location: string;
  images: string[];
  isAvailable: boolean;
  rating: number;
  reviewsCount: number;
  carSpecs?: CarSpecs;
  houseSpecs?: HouseSpecs;
  createdAt: string;
  featured?: boolean;
}

export interface ExtraService {
  id: string;
  title: string;
  description: string;
  price: number;
  priceUnit: 'per_day' | 'per_booking' | 'per_hour';
  iconName: string;
  image: string;
  isAvailable: boolean;
  category: string;
}

export interface ContactMessage {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  message: string;
  date: string;
  status: 'unread' | 'read' | 'replied';
  replyNote?: string;
}

export interface UserProfile {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatar?: string;
  role: 'user' | 'admin';
  joinedAt: string;
  driverLicense?: string;
  idNumber?: string;
  address?: string;
  contactHistory?: ContactMessage[];
}

export interface BookingServiceSelection {
  serviceId: string;
  title: string;
  price: number;
  priceUnit: 'per_day' | 'per_booking' | 'per_hour';
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  userProfile?: UserProfile;
  listingId: string;
  listingType: ListingType | 'service';
  itemTitle: string;
  itemImage: string;
  location: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyRate: number;
  selectedServices: BookingServiceSelection[];
  subtotal: number;
  serviceFee: number;
  tax: number;
  totalPrice: number;
  paymentMethod: 'card' | 'paypal' | 'apple_pay';
  paymentLast4: string;
  idNumber?: string;
  status: 'pending_payment' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  paymentConfirmed?: boolean;
  receiptPermitted?: boolean;
  bookingDate: string;
  notes?: string;
}

export interface FilterOptions {
  type: 'all' | 'car' | 'house' | 'service';
  searchQuery: string;
  location: string;
  minPrice: number;
  maxPrice: number;
  availableOnly: boolean;
  sortBy: 'price_asc' | 'price_desc' | 'rating' | 'newest';
  seats?: number;
  bedrooms?: number;
  transmission?: string;
  propertyType?: string;
}
