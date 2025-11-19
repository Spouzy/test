"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { 
  LayoutDashboard, Calendar, DollarSign, Star, MessageCircle,
  Settings, Plus, Edit, Trash2, Eye, TrendingUp, Users, Award
} from "lucide-react";

export default function HostDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { label: "Total Earnings", value: "$12,450", change: "+12.5%", icon: DollarSign, color: "text-green-600" },
    { label: "Active Listings", value: "5", change: "+1", icon: LayoutDashboard, color: "text-primary-600" },
    { label: "Total Bookings", value: "89", change: "+8", icon: Calendar, color: "text-blue-600" },
    { label: "Average Rating", value: "4.8", change: "+0.2", icon: Star, color: "text-amber-600" },
  ];

  const listings = [
    {
      id: 1,
      title: "3-Day Sahara Desert Adventure",
      status: "Active",
      bookings: 34,
      rating: 4.9,
      revenue: "$6,290",
      image: "🐪"
    },
    {
      id: 2,
      title: "Traditional Riad Cooking Class",
      status: "Active",
      bookings: 28,
      rating: 4.8,
      revenue: "$1,820",
      image: "🍽️"
    },
    {
      id: 3,
      title: "Marrakech City Tour",
      status: "Active",
      bookings: 27,
      rating: 4.7,
      revenue: "$2,160",
      image: "🕌"
    },
  ];

  const upcomingBookings = [
    {
      id: 1,
      guest: "Sarah L.",
      experience: "3-Day Sahara Desert Adventure",
      date: "Dec 15, 2024",
      guests: 2,
      amount: "$370",
      status: "Confirmed"
    },
    {
      id: 2,
      guest: "Marco T.",
      experience: "Traditional Riad Cooking Class",
      date: "Dec 18, 2024",
      guests: 4,
      amount: "$260",
      status: "Confirmed"
    },
    {
      id: 3,
      guest: "Emma K.",
      experience: "Marrakech City Tour",
      date: "Dec 20, 2024",
      guests: 3,
      amount: "$240",
      status: "Pending"
    },
  ];

  const recentReviews = [
    {
      id: 1,
      guest: "Sarah L.",
      experience: "3-Day Sahara Desert Adventure",
      rating: 5,
      comment: "Absolutely incredible experience! Ahmed was an amazing guide...",
      date: "2 days ago"
    },
    {
      id: 2,
      guest: "Marco T.",
      experience: "Traditional Riad Cooking Class",
      rating: 5,
      comment: "Best cooking class ever! Learned so much about Moroccan cuisine...",
      date: "5 days ago"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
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
                <MessageCircle className="w-4 h-4 mr-2" />
                Messages
              </Button>
              <Button variant="primary" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Listing
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, Ahmed! 👋</h1>
              <p className="text-primary-100 text-lg">Here's what's happening with your listings today</p>
            </div>
            <div className="hidden md:block text-6xl">📊</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-semibold text-green-600">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-8">
              {["overview", "listings", "bookings", "reviews", "settings"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 font-semibold capitalize transition-colors relative ${
                    activeTab === tab
                      ? "text-primary-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Upcoming Bookings */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Upcoming Bookings</h2>
                    <Button variant="ghost" size="sm">View All</Button>
                  </div>
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="flex-1">
                          <div className="font-bold text-gray-900 mb-1">{booking.guest}</div>
                          <div className="text-sm text-gray-600">{booking.experience}</div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div>
                            <div className="text-gray-600">Date</div>
                            <div className="font-semibold text-gray-900">{booking.date}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Guests</div>
                            <div className="font-semibold text-gray-900">{booking.guests}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Amount</div>
                            <div className="font-semibold text-gray-900">{booking.amount}</div>
                          </div>
                          <div>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              booking.status === "Confirmed"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Reviews */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Recent Reviews</h2>
                    <Button variant="ghost" size="sm">View All</Button>
                  </div>
                  <div className="space-y-4">
                    {recentReviews.map((review) => (
                      <div key={review.id} className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-bold text-gray-900">{review.guest}</div>
                            <div className="text-sm text-gray-600">{review.experience}</div>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{review.comment}</p>
                        <div className="text-sm text-gray-500">{review.date}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "listings" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">My Listings</h2>
                  <Button variant="primary">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Listing
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {listings.map((listing) => (
                    <div key={listing.id} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all">
                      <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center text-8xl">
                        {listing.image}
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                            {listing.status}
                          </span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-primary-500 text-primary-500" />
                            <span className="font-bold text-gray-900">{listing.rating}</span>
                          </div>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-4 line-clamp-2">{listing.title}</h3>
                        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                          <div>
                            <div className="text-gray-600">Bookings</div>
                            <div className="font-semibold text-gray-900">{listing.bookings}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Revenue</div>
                            <div className="font-semibold text-gray-900">{listing.revenue}</div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" className="flex-1">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "bookings" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">All Bookings</h2>
                <div className="bg-gray-50 rounded-xl p-8 text-center">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">View and manage all your bookings here</p>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Guest Reviews</h2>
                <div className="bg-gray-50 rounded-xl p-8 text-center">
                  <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Manage and respond to guest reviews</p>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                <div className="bg-gray-50 rounded-xl p-8 text-center">
                  <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Update your profile and preferences</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
