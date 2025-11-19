import mongoose, { Schema, Model } from 'mongoose';
import type { Booking } from '@/types';

const BookingSchema = new Schema<Booking>({
  bookingNumber: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  offerId: {
    type: String,
    required: true,
    index: true,
  },
  travelerId: {
    type: String,
    required: true,
    index: true,
  },
  providerId: {
    type: String,
    required: true,
    index: true,
  },
  
  // Dates
  startDate: {
    type: Date,
    required: true,
    index: true,
  },
  endDate: Date,
  
  // Participants
  participants: {
    adults: {
      type: Number,
      required: true,
      min: 1,
    },
    children: {
      type: Number,
      default: 0,
    },
    infants: {
      type: Number,
      default: 0,
    },
  },
  
  // Pricing
  basePrice: {
    type: Number,
    required: true,
  },
  addons: [{
    name: String,
    price: Number,
  }],
  totalPrice: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'EUR',
  },
  commission: {
    type: Number,
    required: true,
  },
  
  // Payment
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded', 'cancelled'],
    default: 'pending',
    index: true,
  },
  paymentIntentId: String,
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
    index: true,
  },
  
  // Additional
  specialRequests: String,
  contactPhone: String,
}, {
  timestamps: true,
});

// Compound indexes
BookingSchema.index({ travelerId: 1, status: 1 });
BookingSchema.index({ providerId: 1, status: 1 });
BookingSchema.index({ startDate: 1, status: 1 });

export const BookingModel: Model<Booking> = mongoose.models.Booking || mongoose.model<Booking>('Booking', BookingSchema);
