'use client';

import { Offer } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Users, Clock } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface OfferCardProps {
  offer: Offer;
}

export function OfferCard({ offer }: OfferCardProps) {
  return (
    <Link
      href={`/offers/${offer.slug}`}
      className="group block bg-white rounded-moroccan overflow-hidden shadow-moroccan hover:shadow-moroccan-lg transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={offer.images[0] || '/images/placeholder.jpg'}
          alt={offer.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {offer.badges.map((badge) => (
            <span
              key={badge}
              className="px-2 py-1 text-xs font-semibold rounded-md bg-white/90 backdrop-blur-sm"
            >
              {badge === 'authentic' && '🏛️ Authentic'}
              {badge === 'premium' && '⭐ Premium'}
              {badge === 'sustainable' && '🌱 Sustainable'}
              {badge === 'local' && '🤝 Local'}
            </span>
          ))}
        </div>
        
        {/* Rating */}
        {offer.rating > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-md">
            <Star className="w-4 h-4 fill-accent-500 text-accent-500" />
            <span className="text-sm font-semibold">{offer.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-600">({offer.reviewCount})</span>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2 mb-2">
          {offer.title}
        </h3>
        
        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4" />
          <span>{offer.city}, {offer.region}</span>
        </div>
        
        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {offer.shortDescription || offer.description}
        </p>
        
        {/* Meta info */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          {offer.duration && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{offer.duration} {offer.durationUnit}</span>
            </div>
          )}
          {offer.capacity && (
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>Up to {offer.capacity.max}</span>
            </div>
          )}
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              {formatPrice(offer.price, offer.currency)}
            </span>
            <span className="text-sm text-gray-500 ml-1">
              {offer.priceUnit === 'per_person' && '/ person'}
              {offer.priceUnit === 'per_night' && '/ night'}
              {offer.priceUnit === 'per_group' && '/ group'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
