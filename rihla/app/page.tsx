import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Search, MapPin, Sparkles, Globe, Shield, Heart } from "lucide-react";

export default function Home() {
  const cities = [
    { name: "Marrakech", image: "/images/marrakech.jpg", count: 156 },
    { name: "Fès", image: "/images/fes.jpg", count: 89 },
    { name: "Chefchaouen", image: "/images/chefchaouen.jpg", count: 67 },
    { name: "Essaouira", image: "/images/essaouira.jpg", count: 45 },
    { name: "Sahara", image: "/images/sahara.jpg", count: 123 },
    { name: "Atlas Mountains", image: "/images/atlas.jpg", count: 78 },
  ];

  const experiences = [
    {
      title: "Desert Adventures",
      description: "Experience the magic of the Sahara",
      icon: "🐪",
      count: 48,
    },
    {
      title: "Cultural Immersion",
      description: "Authentic Moroccan traditions",
      icon: "🎨",
      count: 92,
    },
    {
      title: "Mountain Trekking",
      description: "Explore the Atlas peaks",
      icon: "⛰️",
      count: 56,
    },
    {
      title: "Coastal Getaways",
      description: "Surf and relax by the Atlantic",
      icon: "🏄",
      count: 34,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sahara-50 to-white">
      {/* Header/Nav */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl">🇲🇦</span>
            <span className="text-2xl font-display font-bold text-primary-600">Rihla</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/search" className="text-gray-700 hover:text-primary-600 transition-colors">
              Explore
            </Link>
            <Link href="/how-it-works" className="text-gray-700 hover:text-primary-600 transition-colors">
              How it Works
            </Link>
            <Link href="/become-provider" className="text-gray-700 hover:text-primary-600 transition-colors">
              Become a Provider
            </Link>
          </nav>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-secondary-50 to-accent-100 opacity-50"></div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 shadow-moroccan">
              <Sparkles className="w-4 h-4 text-accent-600" />
              <span className="text-sm font-medium text-gray-700">
                Your Authentic Moroccan Journey
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 mb-6">
              Discover the <span className="text-primary-600">Real</span> Morocco
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Connect with verified local providers for authentic experiences, premium stays, 
              and sustainable tourism across Morocco
            </p>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto bg-white rounded-moroccan shadow-moroccan-lg p-2">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 border-r border-gray-200">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                  />
                </div>
                
                <div className="flex-1 flex items-center gap-3 px-4 py-3 border-r border-gray-200">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="What are you looking for?"
                    className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                  />
                </div>
                
                <Button variant="primary" size="lg" className="md:w-auto">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
            
            {/* Quick filters */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              {["Desert Tours", "Riads", "Trekking", "Surf Camps", "Cooking Classes"].map((tag) => (
                <button
                  key={tag}
                  className="px-4 py-2 bg-white hover:bg-primary-50 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:text-primary-600 hover:border-primary-300 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Verified Providers</h3>
              <p className="text-gray-600">
                All providers are KYC-verified with authentic reviews from real travelers
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Authentic Experiences</h3>
              <p className="text-gray-600">
                Connect directly with local guides, artisans, and hosts for genuine cultural immersion
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sustainable Tourism</h3>
              <p className="text-gray-600">
                Support local communities and eco-responsible practices while traveling responsibly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Explore Morocco
            </h2>
            <p className="text-xl text-gray-600">
              From imperial cities to desert dunes, discover unique destinations
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {cities.map((city) => (
              <Link
                key={city.name}
                href={`/search?city=${city.name.toLowerCase()}`}
                className="group relative h-64 rounded-moroccan overflow-hidden shadow-moroccan hover:shadow-moroccan-lg transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h3 className="text-white font-bold text-xl mb-1">{city.name}</h3>
                  <p className="text-white/90 text-sm">{city.count} experiences</p>
                </div>
                <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                  <span className="text-4xl">{city.name.includes('Sahara') ? '🏜️' : city.name.includes('Atlas') ? '⛰️' : '🏛️'}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Find Your Perfect Experience
            </h2>
            <p className="text-xl text-gray-600">
              Curated categories for every type of traveler
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((exp) => (
              <Link
                key={exp.title}
                href={`/search?theme=${exp.title.toLowerCase().replace(' ', '-')}`}
                className="group bg-white p-6 rounded-moroccan shadow-moroccan hover:shadow-moroccan-lg transition-all duration-300"
              >
                <div className="text-5xl mb-4">{exp.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {exp.title}
                </h3>
                <p className="text-gray-600 mb-3">{exp.description}</p>
                <span className="text-sm text-primary-600 font-medium">
                  {exp.count} experiences →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers discovering authentic Morocco through local experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
              Browse Experiences
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              Become a Provider
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🇲🇦</span>
                <span className="text-2xl font-display font-bold text-white">Rihla</span>
              </div>
              <p className="text-sm">
                Your gateway to authentic Moroccan experiences
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/search">Search Experiences</Link></li>
                <li><Link href="/destinations">Destinations</Link></li>
                <li><Link href="/providers">Top Providers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/how-it-works">How It Works</Link></li>
                <li><Link href="/blog">Blog</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/safety">Safety</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 Rihla. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
