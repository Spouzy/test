import Link from "next/link";
import { MapPin, Star, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function DestinationsPage() {
  const destinations = [
    {
      name: "Marrakech",
      image: "🏛️",
      gradient: "from-orange-500 to-red-600",
      description: "The Red City - A vibrant blend of ancient medinas, bustling souks, and stunning palaces",
      experiences: 156,
      rating: 4.8,
      highlights: ["Jemaa el-Fnaa", "Bahia Palace", "Majorelle Garden", "Koutoubia Mosque"],
      bestFor: ["Shopping", "Culture", "Food", "Architecture"]
    },
    {
      name: "Sahara Desert",
      image: "🏜️",
      gradient: "from-amber-400 to-orange-500",
      description: "Golden dunes stretching to infinity - Experience the magic of the world's hottest desert",
      experiences: 123,
      rating: 4.9,
      highlights: ["Erg Chebbi Dunes", "Camel Trekking", "Stargazing", "Berber Camps"],
      bestFor: ["Adventure", "Photography", "Camping", "Sunrise/Sunset"]
    },
    {
      name: "Chefchaouen",
      image: "💙",
      gradient: "from-blue-400 to-blue-600",
      description: "The Blue Pearl - Picturesque mountain town famous for its striking blue-washed buildings",
      experiences: 67,
      rating: 4.7,
      highlights: ["Blue Medina", "Spanish Mosque", "Ras El Maa Waterfall", "Local Crafts"],
      bestFor: ["Photography", "Hiking", "Relaxation", "Art"]
    },
    {
      name: "Fes",
      image: "🕌",
      gradient: "from-emerald-500 to-teal-600",
      description: "Morocco's spiritual capital - Home to the world's oldest university and medieval medina",
      experiences: 98,
      rating: 4.6,
      highlights: ["Fes el-Bali", "Bou Inania Madrasa", "Chouara Tannery", "Al Quaraouiyine"],
      bestFor: ["History", "Culture", "Architecture", "Crafts"]
    },
    {
      name: "Essaouira",
      image: "🌊",
      gradient: "from-cyan-400 to-blue-500",
      description: "Coastal gem - A laid-back seaside town with pristine beaches and fresh seafood",
      experiences: 78,
      rating: 4.7,
      highlights: ["Skala de la Ville", "Port & Fishing", "Beach & Surfing", "Music Festival"],
      bestFor: ["Beach", "Surfing", "Seafood", "Wind Sports"]
    },
    {
      name: "Atlas Mountains",
      image: "⛰️",
      gradient: "from-slate-500 to-slate-700",
      description: "Majestic peaks - North Africa's highest mountain range with stunning hiking trails",
      experiences: 89,
      rating: 4.8,
      highlights: ["Mount Toubkal", "Berber Villages", "Ourika Valley", "Imlil"],
      bestFor: ["Hiking", "Trekking", "Nature", "Villages"]
    },
    {
      name: "Casablanca",
      image: "🌆",
      gradient: "from-indigo-500 to-purple-600",
      description: "Morocco's economic heart - Modern metropolis with Art Deco architecture and beaches",
      experiences: 112,
      rating: 4.5,
      highlights: ["Hassan II Mosque", "Corniche", "Old Medina", "Morocco Mall"],
      bestFor: ["Business", "Modern Life", "Nightlife", "Shopping"]
    },
    {
      name: "Tangier",
      image: "⚓",
      gradient: "from-violet-500 to-purple-600",
      description: "Gateway to Africa - Historic port city where Mediterranean meets Atlantic",
      experiences: 64,
      rating: 4.6,
      highlights: ["Cap Spartel", "Hercules Caves", "Kasbah", "Grand Socco"],
      bestFor: ["History", "Beach", "Culture", "Day Trips"]
    },
    {
      name: "Merzouga",
      image: "🐪",
      gradient: "from-yellow-500 to-orange-600",
      description: "Desert oasis - Gateway to the stunning Erg Chebbi dunes and authentic nomadic life",
      experiences: 91,
      rating: 4.9,
      highlights: ["Erg Chebbi", "Desert Camps", "Fossil Sites", "Nomad Culture"],
      bestFor: ["Desert", "Camping", "Adventure", "Authenticity"]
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
              <Button variant="ghost" size="sm">Sign In</Button>
              <Button variant="primary" size="sm">Get Started</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Explore Morocco's
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Most Beautiful Destinations
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            From imperial cities to desert dunes, discover the diverse landscapes and rich culture of Morocco
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-xl">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="flex-1 outline-none text-gray-800"
              />
              <Button variant="primary">Search</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <div
                key={destination.name}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                {/* Image/Icon Section */}
                <div className={`relative h-64 bg-gradient-to-br ${destination.gradient} flex items-center justify-center text-9xl`}>
                  {destination.image}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
                    <Star className="w-4 h-4 fill-primary-500 text-primary-500" />
                    <span className="font-bold text-gray-900">{destination.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-3">
                    {destination.name}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {destination.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
                    <span className="font-semibold">{destination.experiences} experiences</span>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-gray-900 mb-3">Top Attractions</h4>
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights.slice(0, 3).map((highlight) => (
                        <span
                          key={highlight}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Best For */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-gray-900 mb-3">Best For</h4>
                    <div className="flex flex-wrap gap-2">
                      {destination.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link href={`/search?destination=${destination.name.toLowerCase()}`}>
                    <Button variant="primary" className="w-full group">
                      Explore {destination.name}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-display font-bold mb-6">
            Can't Decide Where to Go?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let our local experts create a custom itinerary based on your interests
          </p>
          <Button variant="secondary" size="lg">
            Plan My Trip
          </Button>
        </div>
      </section>
    </div>
  );
}
