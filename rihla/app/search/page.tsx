'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { OfferCard } from '@/components/search/OfferCard';
import { Button } from '@/components/ui/Button';
import { Search, SlidersHorizontal, MapIcon, Grid3x3, X } from 'lucide-react';
import type { Offer, SearchFilters } from '@/types';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<SearchFilters>({
    city: searchParams.get('city') || undefined,
    query: searchParams.get('query') || '',
  });
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data - replace with actual API call
  const mockOffers: Offer[] = [
    {
      _id: '1',
      providerId: 'provider1',
      type: 'activity',
      title: '3-Day Desert Trek to Merzouga with Nomad Family Stay',
      slug: '3-day-desert-trek-merzouga',
      description: 'Experience authentic desert life with a Berber nomad family. Trek through stunning dunes, enjoy traditional meals, and sleep under the stars.',
      shortDescription: 'Authentic desert experience with nomad family',
      images: ['/images/desert-trek.jpg'],
      city: 'Merzouga',
      region: 'Sahara',
      coordinates: { lat: 31.0901, lng: -4.0133 },
      price: 85,
      currency: 'EUR',
      priceUnit: 'per_person',
      duration: 3,
      durationUnit: 'days',
      capacity: { min: 2, max: 8 },
      languages: ['fr', 'en', 'ar'],
      difficulty: 'moderate',
      themes: ['adventure', 'culture', 'desert'],
      tags: ['camel', 'camping', 'nomads'],
      badges: ['authentic', 'sustainable', 'local'],
      included: ['Guide', 'Meals', 'Accommodation', 'Transport'],
      excluded: ['Travel insurance', 'Personal expenses'],
      availability: { type: 'calendar', calendar: [] },
      rating: 4.8,
      reviewCount: 127,
      status: 'published',
      featured: true,
      sponsored: false,
      views: 2834,
      bookings: 89,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      _id: '2',
      providerId: 'provider2',
      type: 'accommodation',
      title: 'Luxury Riad in Marrakech Medina with Rooftop Terrace',
      slug: 'luxury-riad-marrakech-medina',
      description: 'Traditional Moroccan riad beautifully restored with modern comforts. Located in the heart of the medina, featuring a stunning rooftop terrace with Atlas Mountains views.',
      shortDescription: 'Authentic riad with modern luxury',
      images: ['/images/riad.jpg'],
      city: 'Marrakech',
      region: 'Marrakech-Safi',
      coordinates: { lat: 31.6295, lng: -7.9811 },
      price: 120,
      currency: 'EUR',
      priceUnit: 'per_night',
      capacity: { min: 1, max: 4 },
      languages: ['fr', 'en', 'ar'],
      themes: ['culture', 'wellness'],
      tags: ['medina', 'rooftop', 'pool'],
      badges: ['premium', 'authentic'],
      included: ['Breakfast', 'WiFi', 'Airport transfer'],
      excluded: ['Meals'],
      availability: { type: 'calendar', calendar: [] },
      rating: 4.9,
      reviewCount: 203,
      status: 'published',
      featured: true,
      sponsored: false,
      views: 5021,
      bookings: 156,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      _id: '3',
      providerId: 'provider3',
      type: 'experience',
      title: 'Traditional Moroccan Cooking Class with Market Visit',
      slug: 'cooking-class-marrakech',
      description: 'Learn to cook authentic Moroccan dishes with a local chef. Start with a guided visit to the souk to buy fresh ingredients, then prepare a full traditional meal.',
      shortDescription: 'Hands-on cooking with local chef',
      images: ['/images/cooking.jpg'],
      city: 'Marrakech',
      region: 'Marrakech-Safi',
      coordinates: { lat: 31.6295, lng: -7.9811 },
      price: 65,
      currency: 'EUR',
      priceUnit: 'per_person',
      duration: 4,
      durationUnit: 'hours',
      capacity: { min: 2, max: 10 },
      languages: ['fr', 'en'],
      difficulty: 'easy',
      themes: ['gastronomy', 'culture'],
      tags: ['cooking', 'food', 'market'],
      badges: ['authentic', 'local'],
      included: ['Chef instructor', 'Ingredients', 'Meal', 'Recipe book'],
      excluded: ['Transport'],
      availability: { type: 'calendar', calendar: [] },
      rating: 4.7,
      reviewCount: 94,
      status: 'published',
      featured: false,
      sponsored: false,
      views: 1432,
      bookings: 67,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setOffers(mockOffers);
      setLoading(false);
    }, 800);
  }, [filters]);

  const cities = [
    'All Cities',
    'Marrakech',
    'Fès',
    'Chefchaouen',
    'Essaouira',
    'Merzouga',
    'Casablanca',
    'Rabat',
  ];

  const offerTypes = [
    { value: 'accommodation', label: 'Accommodations' },
    { value: 'activity', label: 'Activities' },
    { value: 'transport', label: 'Transport' },
    { value: 'circuit', label: 'Circuits' },
    { value: 'experience', label: 'Experiences' },
  ];

  const badges = [
    { value: 'authentic', label: '🏛️ Authentic' },
    { value: 'premium', label: '⭐ Premium' },
    { value: 'sustainable', label: '🌱 Sustainable' },
    { value: 'local', label: '🤝 Local' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-2 mr-4">
              <span className="text-2xl">🇲🇦</span>
              <span className="text-xl font-display font-bold text-primary-600">Rihla</span>
            </a>
            
            {/* Search bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search experiences, cities, activities..."
                  value={filters.query}
                  onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-moroccan focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
              {filters.city ? `Experiences in ${filters.city}` : 'Explore Morocco'}
            </h1>
            <p className="text-gray-600">
              {offers.length} experiences found
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
            
            <div className="flex items-center gap-1 bg-white rounded-moroccan border border-gray-200 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-600'
                }`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'map' ? 'bg-primary-100 text-primary-600' : 'text-gray-600'
                }`}
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setFilters({ ...filters, city: city === 'All Cities' ? undefined : city })}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                (city === 'All Cities' && !filters.city) || filters.city === city
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="flex gap-6">
          {/* Filters sidebar */}
          {showFilters && (
            <div className="w-80 flex-shrink-0">
              <div className="bg-white rounded-moroccan shadow-moroccan p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Offer type */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Type</h4>
                  <div className="space-y-2">
                    {offerTypes.map((type) => (
                      <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.type?.includes(type.value as any)}
                          onChange={(e) => {
                            const current = filters.type || [];
                            setFilters({
                              ...filters,
                              type: e.target.checked
                                ? [...current, type.value as any]
                                : current.filter(t => t !== type.value),
                            });
                          }}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Badges */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Special Labels</h4>
                  <div className="space-y-2">
                    {badges.map((badge) => (
                      <label key={badge.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.badges?.includes(badge.value as any)}
                          onChange={(e) => {
                            const current = filters.badges || [];
                            setFilters({
                              ...filters,
                              badges: e.target.checked
                                ? [...current, badge.value as any]
                                : current.filter(b => b !== badge.value),
                            });
                          }}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700">{badge.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price range */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice || ''}
                      onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) || undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice || ''}
                      onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) || undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                </div>

                <Button variant="primary" className="w-full">
                  Apply Filters
                </Button>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="flex-1">
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white rounded-moroccan overflow-hidden shadow-moroccan animate-pulse">
                    <div className="h-48 bg-gray-200"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {offers.map((offer) => (
                  <OfferCard key={offer._id} offer={offer} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-moroccan overflow-hidden shadow-moroccan h-[800px]">
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <MapIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <p>Map view coming soon</p>
                    <p className="text-sm mt-2">Integrate with Mapbox for interactive map</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
