import mongoose, { Schema, Model } from 'mongoose';
import type { User } from '@/types';

const UserSchema = new Schema<User>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['traveler', 'provider', 'admin'],
    default: 'traveler',
  },
  userType: {
    type: String,
    enum: ['individual', 'agency'],
  },
  experienceLevel: {
    type: String,
    enum: ['luxury', 'accessible'],
  },
  avatar: String,
  phone: String,
  languages: {
    type: [String],
    default: ['en'],
  },
  preferences: {
    themes: [String],
    budget: {
      min: Number,
      max: Number,
    },
    travelStyle: [String],
  },
}, {
  timestamps: true,
});

UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });

export const UserModel: Model<User> = mongoose.models.User || mongoose.model<User>('User', UserSchema);
