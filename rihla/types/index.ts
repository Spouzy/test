// Global TypeScript type definitions

export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'traveler' | 'provider' | 'admin';
  userType?: 'individual' | 'agency';
  experienceLevel?: 'luxury' | 'accessible';
  avatar?: string;
  phone?: string;
  languages: string[];
  preferences?: {
    themes: string[];
    budget?: { min: number; max: number };
    travelStyle?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Provider extends User {
  businessName: string;
  businessType: 'accommodation' | 'activity' | 'transport' | 'guide' | 'experience';
  verified: boolean;
  kycStatus: 'pending' | 'approved' | 'rejected';
  kycDocuments: {
    idCard?: string;
    license?: string;
    businessRegistration?: string;
  };
  certifications: string[];
  sustainabilityLabels: string[];
  rating: number;
  reviewCount: number;
  responseTime?: number;
  commissionRate: number;
}

export interface Offer {
  _id: string;
  providerId: string;
  provider?: Provider;
  type: 'accommodation' | 'activity' | 'transport' | 'circuit' | 'experience';
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  images: string[];
  videos?: string[];
  
  // Location
  city: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  
  // Pricing
  price: number;
  currency: string;
  priceUnit: 'per_person' | 'per_night' | 'per_group' | 'total';
  
  // Details
  duration?: number;
  durationUnit?: 'hours' | 'days' | 'nights';
  capacity?: { min: number; max: number };
  languages: string[];
  difficulty?: 'easy' | 'moderate' | 'challenging';
  
  // Categories & Tags
  themes: string[];
  tags: string[];
  badges: ('authentic' | 'premium' | 'sustainable' | 'local')[];
  
  // Inclusions
  included: string[];
  excluded: string[];
  
  // Availability
  availability: {
    type: 'calendar' | 'on_request';
    calendar?: Date[];
  };
  
  // Reviews
  rating: number;
  reviewCount: number;
  
  // Metadata
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  sponsored: boolean;
  views: number;
  bookings: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Booking {
  _id: string;
  bookingNumber: string;
  offerId: string;
  offer?: Offer;
  travelerId: string;
  traveler?: User;
  providerId: string;
  provider?: Provider;
  
  // Dates
  startDate: Date;
  endDate?: Date;
  
  // Participants
  participants: {
    adults: number;
    children?: number;
    infants?: number;
  };
  
  // Pricing
  basePrice: number;
  addons: Array<{
    name: string;
    price: number;
  }>;
  totalPrice: number;
  currency: string;
  commission: number;
  
  // Payment
  paymentStatus: 'pending' | 'paid' | 'refunded' | 'cancelled';
  paymentIntentId?: string;
  
  // Status
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  
  // Additional
  specialRequests?: string;
  contactPhone?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  _id: string;
  bookingId: string;
  offerId: string;
  travelerId: string;
  traveler?: User;
  providerId: string;
  
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
  
  // Detailed ratings
  detailedRatings?: {
    accuracy?: number;
    communication?: number;
    cleanliness?: number;
    value?: number;
  };
  
  // Verification
  verified: boolean;
  helpful: number;
  
  // Provider response
  providerResponse?: {
    comment: string;
    createdAt: Date;
  };
  
  status: 'pending' | 'published' | 'hidden';
  createdAt: Date;
}

export interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  sender?: User;
  receiverId: string;
  receiver?: User;
  
  content: string;
  originalLanguage: string;
  translatedContent?: Record<string, string>;
  
  type: 'text' | 'system' | 'booking_request' | 'booking_confirmation';
  
  read: boolean;
  readAt?: Date;
  
  createdAt: Date;
}

export interface Itinerary {
  _id: string;
  userId: string;
  
  // Input preferences
  duration: number;
  budget: number;
  cities: string[];
  interests: string[];
  travelStyle: string;
  languages: string[];
  mobility: 'public' | 'private' | 'rental';
  
  // Generated itinerary
  days: Array<{
    day: number;
    date: Date;
    city: string;
    activities: Array<{
      time: string;
      offerId?: string;
      offer?: Offer;
      title: string;
      description: string;
      duration: number;
    }>;
    accommodation?: {
      offerId: string;
      offer?: Offer;
    };
  }>;
  
  // Metadata
  totalEstimatedCost: number;
  status: 'draft' | 'finalized' | 'booked';
  
  createdAt: Date;
  updatedAt: Date;
}

export interface SearchFilters {
  query?: string;
  city?: string;
  region?: string;
  type?: Offer['type'][];
  themes?: string[];
  minPrice?: number;
  maxPrice?: number;
  languages?: string[];
  difficulty?: Offer['difficulty'][];
  badges?: Offer['badges'][];
  startDate?: Date;
  endDate?: Date;
  participants?: number;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'popular';
}

export interface NFTCertificate {
  _id: string;
  userId: string;
  bookingId: string;
  
  tokenId: string;
  contractAddress: string;
  blockchain: 'ethereum' | 'polygon';
  
  type: 'experience' | 'badge' | 'achievement';
  name: string;
  description: string;
  image: string;
  
  metadata: {
    experience?: string;
    location?: string;
    date?: Date;
    provider?: string;
  };
  
  mintedAt: Date;
}
