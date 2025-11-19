"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Search, Menu, X, User, Heart, Calendar } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "backdrop-luxury border-b border-gray-200 shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group z-10">
            <div className="relative">
              <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-all duration-300">
                <span className="text-2xl">🇲🇦</span>
              </div>
            </div>
            <div>
              <span className="text-2xl font-display font-bold text-gray-900">
                Rihla
              </span>
              <p className="text-xs text-gray-600 -mt-0.5 font-medium">Discover Morocco</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/destinations"
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Destinations
            </Link>
            <Link
              href="/search"
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Experiences
            </Link>
            <Link
              href="/how-it-works"
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              How it Works
            </Link>
            <Link
              href="/host/dashboard"
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Become a Host
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors">
              <Heart className="w-5 h-5 text-gray-700" />
            </button>
            <Button variant="ghost" size="sm" className="font-medium">
              Sign In
            </Button>
            <Button variant="primary" size="sm" className="font-medium shadow-soft">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors z-10"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-900" />
            ) : (
              <Menu className="w-6 h-6 text-gray-900" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
          <div className="container mx-auto px-4 py-6 space-y-4">
            <Link
              href="/destinations"
              className="block py-3 text-base font-medium text-gray-900 hover:text-primary-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Destinations
            </Link>
            <Link
              href="/search"
              className="block py-3 text-base font-medium text-gray-900 hover:text-primary-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Experiences
            </Link>
            <Link
              href="/how-it-works"
              className="block py-3 text-base font-medium text-gray-900 hover:text-primary-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              How it Works
            </Link>
            <Link
              href="/host/dashboard"
              className="block py-3 text-base font-medium text-gray-900 hover:text-primary-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Become a Host
            </Link>
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <Button variant="ghost" className="w-full justify-center">
                Sign In
              </Button>
              <Button variant="primary" className="w-full justify-center">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
