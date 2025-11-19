import mongoose, { Schema, Model } from 'mongoose';
import type { Offer } from '@/types';

const OfferSchema = new Schema<Offer>({
  providerId: {
    type: String,
    required: true,
    index: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['accommodation', 'activity', 'transport', 'circuit', 'experience'],
    index: true,
  },
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  description: {
    type: String,
    required: true,
  },
  shortDescription: String,
  images: {
    type: [String],
    required: true,
  },
  videos: [String],
  
  // Location
  city: {
    type: String,
    required: true,
    index: true,
  },
  region: {
    type: String,
    required: true,
    index: true,
  },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  
  // Pricing
  price: {
    type: Number,
    required: true,
    index: true,
  },
  currency: {
    type: String,
    default: 'EUR',
  },
  priceUnit: {
    type: String,
    enum: ['per_person', 'per_night', 'per_group', 'total'],
    default: 'per_person',
  },
  
  // Details
  duration: Number,
  durationUnit: {
    type: String,
    enum: ['hours', 'days', 'nights'],
  },
  capacity: {
    min: Number,
    max: Number,
  },
  languages: {
    type: [String],
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'moderate', 'challenging'],
  },
  
  // Categories & Tags
  themes: {
    type: [String],
    index: true,
  },
  tags: [String],
  badges: {
    type: [String],
    enum: ['authentic', 'premium', 'sustainable', 'local'],
    index: true,
  },
  
  // Inclusions
  included: [String],
  excluded: [String],
  
  // Availability
  availability: {
    type: {
      type: String,
      enum: ['calendar', 'on_request'],
      default: 'calendar',
    },
    calendar: [Date],
  },
  
  // Reviews
  rating: {
    type: Number,
    default: 0,
    index: true,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  
  // Metadata
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft',
    index: true,
  },
  featured: {
    type: Boolean,
    default: false,
    index: true,
  },
  sponsored: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
  bookings: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Compound indexes for search
OfferSchema.index({ city: 1, type: 1, status: 1 });
OfferSchema.index({ region: 1, type: 1, status: 1 });
OfferSchema.index({ price: 1, status: 1 });
OfferSchema.index({ rating: -1, reviewCount: -1 });
OfferSchema.index({ themes: 1, status: 1 });
OfferSchema.index({ badges: 1, status: 1 });
OfferSchema.index({ coordinates: '2dsphere' });

export const OfferModel: Model<Offer> = mongoose.models.Offer || mongoose.model<Offer>('Offer', OfferSchema);
