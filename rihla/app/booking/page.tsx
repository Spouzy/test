"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Check, Calendar, CreditCard, Shield } from "lucide-react";

export default function BookingPage() {
  const [step, setStep] = useState(1);

  const experience = {
    title: "3-Day Sahara Desert Adventure",
    location: "Merzouga, Morocco",
    price: 185,
    image: "🐪"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/experience/1" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to experience</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {[
              { num: 1, label: "Guest Details" },
              { num: 2, label: "Payment" },
              { num: 3, label: "Confirmation" }
            ].map((item, idx) => (
              <div key={item.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= item.num
                      ? "bg-primary-600 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}>
                    {step > item.num ? <Check className="w-6 h-6" /> : item.num}
                  </div>
                  <span className="text-sm mt-2 font-medium text-gray-700">{item.label}</span>
                </div>
                {idx < 2 && (
                  <div className={`w-24 h-1 mx-4 ${
                    step > item.num ? "bg-primary-600" : "bg-gray-200"
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                {step === 1 && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Guest Details</h2>
                    
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="John"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Special Requests (Optional)
                        </label>
                        <textarea
                          rows={4}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                          placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                        ></textarea>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full mt-8"
                      onClick={() => setStep(2)}
                    >
                      Continue to Payment
                    </Button>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Payment Details</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Card Number *
                        </label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="1234 5678 9012 3456"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Expiry Date *
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            CVV *
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="123"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Cardholder Name *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
                        <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-blue-900">
                          <p className="font-semibold mb-1">Your payment is secure</p>
                          <p className="text-blue-700">We use industry-standard encryption to protect your payment information</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                      <Button
                        variant="ghost"
                        size="lg"
                        className="flex-1"
                        onClick={() => setStep(1)}
                      >
                        Back
                      </Button>
                      <Button
                        variant="primary"
                        size="lg"
                        className="flex-1"
                        onClick={() => setStep(3)}
                      >
                        Complete Booking
                      </Button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
                    <p className="text-lg text-gray-600 mb-8">
                      Your adventure is all set. We've sent confirmation details to your email.
                    </p>
                    <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
                      <div className="text-sm text-gray-600 mb-2">Booking Reference</div>
                      <div className="text-2xl font-bold text-gray-900 mb-6">RHL-2024-{Math.floor(Math.random() * 10000)}</div>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Experience</span>
                          <span className="font-semibold text-gray-900">{experience.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date</span>
                          <span className="font-semibold text-gray-900">Dec 15, 2024</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Guests</span>
                          <span className="font-semibold text-gray-900">2 people</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Link href="/" className="flex-1">
                        <Button variant="ghost" size="lg" className="w-full">
                          Back to Home
                        </Button>
                      </Link>
                      <Button variant="primary" size="lg" className="flex-1">
                        View My Bookings
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-6 shadow-sm sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Booking Summary</h3>
                
                <div className="flex gap-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-200 rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                    {experience.image}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{experience.title}</h4>
                    <p className="text-sm text-gray-600">{experience.location}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-gray-600">Date</div>
                      <div className="font-semibold text-gray-900">Dec 15-17, 2024</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 text-gray-400 flex items-center justify-center">👥</div>
                    <div>
                      <div className="text-gray-600">Guests</div>
                      <div className="font-semibold text-gray-900">2 people</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>${experience.price} × 2 guests</span>
                    <span className="font-semibold">${experience.price * 2}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Service fee</span>
                    <span className="font-semibold">${Math.round(experience.price * 2 * 0.1)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                    <span>Total</span>
                    <span>${Math.round(experience.price * 2 * 1.1)}</span>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
                  <p className="font-semibold mb-1">Free cancellation</p>
                  <p className="text-green-700">Cancel up to 48 hours before your experience for a full refund</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
