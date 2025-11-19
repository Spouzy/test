"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { 
  MapPin, Star, Calendar, Users, Clock, Shield, Heart,
  Check, MessageCircle, Share2, ChevronLeft, ChevronRight,
  Award, Globe, Sparkles
} from "lucide-react";

export default function ExperiencePage() {
  const [selectedDate, setSelectedDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [currentImage, setCurrentImage] = useState(0);

  const images = ["🐪", "🏜️", "⭐", "🌅", "🏕️"];

  const experience = {
    title: "3-Day Sahara Desert Adventure",
    location: "Merzouga, Morocco",
    rating: 4.9,
    reviews: 234,
    price: 185,
    host: {
      name: "Ahmed",
      avatar: "👨",
      verified: true,
      languages: ["English", "Arabic", "French"],
      responseTime: "within an hour",
      responseRate: "100%"
    },
    highlights: [
      "Camel trek through golden dunes",
      "Overnight camping under stars",
      "Traditional Berber dinner",
      "Sunrise over the Sahara",
      "Visit nomadic families",
      "Sandboarding adventure"
    ],
    included: [
      "All meals and accommodations",
      "Professional guide",
      "Camel transportation",
      "Traditional music around campfire",
      "Hotel pickup and drop-off"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Journey to the Desert",
        description: "Depart from Marrakech, travel through the Atlas Mountains, visit Ait Benhaddou, arrive at the desert edge by evening."
      },
      {
        day: "Day 2",
        title: "Into the Sahara",
        description: "Camel trek into the dunes, explore the golden landscape, enjoy traditional Berber dinner and music under the stars."
      },
      {
        day: "Day 3",
        title: "Desert Sunrise & Return",
        description: "Wake early for stunning sunrise, return journey with stops at scenic viewpoints and local markets."
      }
    ],
    requirements: [
      "Moderate fitness level required",
      "Suitable for ages 12 and up",
      "Bring sunscreen and sunglasses",
      "Comfortable walking shoes recommended",
      "Camera for incredible photo opportunities"
    ]
  };

  const reviews = [
    {
      id: 1,
      name: "Sarah L.",
      avatar: "👩",
      rating: 5,
      date: "October 2024",
      comment: "Absolutely incredible experience! Ahmed was an amazing guide and the desert was breathtaking. The camping under stars was magical. Highly recommend!",
      helpful: 24
    },
    {
      id: 2,
      name: "Marco T.",
      avatar: "👨",
      rating: 5,
      date: "September 2024",
      comment: "Best experience of my Morocco trip. Everything was well organized, the food was delicious, and the sunrise was unforgettable. Worth every penny!",
      helpful: 18
    },
    {
      id: 3,
      name: "Emma K.",
      avatar: "👩",
      rating: 4,
      date: "August 2024",
      comment: "Great adventure! The camel ride was fun and the camp was comfortable. Only wish we had more time in the dunes. Ahmed was very knowledgeable.",
      helpful: 12
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🇲🇦</span>
              </div>
              <span className="text-2xl font-display font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                Rihla
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 py-6">
        <div className="relative aspect-[21/9] bg-gradient-to-br from-amber-100 to-orange-200 rounded-3xl overflow-hidden flex items-center justify-center">
          <div className="text-[200px]">{images[currentImage]}</div>
          
          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentImage((prev) => (prev - 1 + images.length) % images.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCurrentImage((prev) => (prev + 1) % images.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImage ? "bg-white w-8" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title and Rating */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-bold">
                  Adventure
                </span>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-primary-500 text-primary-500" />
                  <span className="font-bold text-gray-900">{experience.rating}</span>
                  <span className="text-gray-600">({experience.reviews} reviews)</span>
                </div>
              </div>

              <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
                {experience.title}
              </h1>

              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">{experience.location}</span>
              </div>
            </div>

            {/* Host Info */}
            <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-3xl">
                {experience.host.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg text-gray-900">Hosted by {experience.host.name}</h3>
                  {experience.host.verified && (
                    <Shield className="w-5 h-5 text-primary-600" />
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Speaks: {experience.host.languages.join(", ")}</span>
                  <span>•</span>
                  <span>Responds {experience.host.responseTime}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Host
              </Button>
            </div>

            {/* Highlights */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Experience Highlights</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {experience.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-primary-700" />
                    </div>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h2>
              <div className="space-y-3">
                {experience.included.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Itinerary */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Itinerary</h2>
              <div className="space-y-6">
                {experience.itinerary.map((day, idx) => (
                  <div key={idx} className="relative pl-8 pb-6 border-l-2 border-primary-200 last:border-0">
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="text-sm font-bold text-primary-700 mb-1">{day.day}</div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">{day.title}</h3>
                      <p className="text-gray-700">{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What to Know</h2>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                <div className="space-y-3">
                  {experience.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0 mt-2"></div>
                      <span className="text-gray-800">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Guest Reviews</h2>
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 fill-primary-500 text-primary-500" />
                  <span className="text-2xl font-bold">{experience.rating}</span>
                  <span className="text-gray-600">({experience.reviews} reviews)</span>
                </div>
              </div>

              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                        {review.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-gray-900">{review.name}</h4>
                            <p className="text-sm text-gray-500">{review.date}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 mb-3">{review.comment}</p>
                        <button className="text-sm text-gray-600 hover:text-gray-900">
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="ghost" className="w-full mt-6">
                Show All {experience.reviews} Reviews
              </Button>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white border border-gray-200 rounded-3xl shadow-xl p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">
                    ${experience.price}
                  </div>
                  <div className="text-gray-600">per person</div>
                </div>

                {/* Date Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                {/* Guest Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Guests
                  </label>
                  <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-xl">
                    <Users className="w-5 h-5 text-gray-400" />
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="w-8 h-8 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 font-bold"
                      >
                        -
                      </button>
                      <span className="font-bold text-lg">{guests}</span>
                      <button
                        onClick={() => setGuests(guests + 1)}
                        className="w-8 h-8 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 py-6 border-y border-gray-200">
                  <div className="flex items-center justify-between text-gray-700">
                    <span>${experience.price} × {guests} guests</span>
                    <span className="font-semibold">${experience.price * guests}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Service fee</span>
                    <span className="font-semibold">${Math.round(experience.price * guests * 0.1)}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${Math.round(experience.price * guests * 1.1)}</span>
                  </div>
                </div>

                <Button variant="primary" className="w-full mb-4" size="lg">
                  Reserve Now
                </Button>

                <p className="text-center text-sm text-gray-600 mb-6">
                  You won't be charged yet
                </p>

                {/* Trust Badges */}
                <div className="space-y-3 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Shield className="w-5 h-5 text-primary-600" />
                    <span>Verified host with 100% response rate</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Award className="w-5 h-5 text-primary-600" />
                    <span>Highly rated by 234 previous guests</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Globe className="w-5 h-5 text-primary-600" />
                    <span>Free cancellation up to 48h before</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
