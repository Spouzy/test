# 🇲🇦 Rihla - Your Authentic Moroccan Journey

A premium marketplace platform connecting travelers with verified local tourism providers across Morocco. Built with Next.js 14, TypeScript, Tailwind CSS, and MongoDB.

## 🌟 Project Vision

Rihla is the first platform specializing in authentic, premium, and sustainable tourism experiences in Morocco. We connect international travelers seeking immersive experiences with verified local providers: riads, guides, activities, transport, and cultural experiences.

## ✨ Key Features

### For Travelers
- **Advanced Search Engine** - Find experiences by city, theme, budget, language, and sustainability
- **Smart Recommendations** - AI-powered personalized suggestions
- **Custom Itineraries** - AI-generated multi-day travel plans
- **Real-time Chat** - Communicate with providers with automatic translation
- **Secure Booking** - Integrated payment system with Stripe
- **Reviews & Ratings** - Verified reviews from real bookings
- **Multi-language Support** - FR, EN, AR, ES, DE

### For Providers
- **KYC Verification** - Secure identity and license verification
- **Dashboard** - Manage offers, calendar, and bookings
- **Analytics** - Track views, conversion rates, and revenue
- **Messaging** - Direct communication with travelers
- **Multiple Offer Types** - Accommodations, activities, transport, circuits, experiences

### Technology Highlights
- 🎨 **Morocco-Inspired Design System** - Custom Tailwind config with authentic color palette
- 🌍 **Internationalization** - Full i18n support with RTL for Arabic
- 📱 **PWA-Ready** - Mobile-first progressive web app
- 🤖 **AI Integration** - Chatbot, recommendations, itinerary generation
- 🗺️ **Interactive Maps** - Mapbox integration for location-based search
- 🔒 **GDPR Compliant** - Full data protection and privacy controls

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB database
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Set up environment variables**
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your configuration:
- MongoDB connection string
- NextAuth secrets
- Stripe keys
- Mapbox token
- AI API keys (OpenAI, etc.)

3. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
rihla/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── search/            # Search & listings
│   ├── onboarding/        # User onboarding flow
│   ├── offers/[slug]/     # Offer detail pages
│   ├── dashboard/         # User dashboards
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components
│   ├── search/           # Search-related components
│   ├── booking/          # Booking flow components
│   └── dashboard/        # Dashboard components
├── lib/                  # Utility libraries
│   ├── db/              # Database connections
│   ├── auth/            # Authentication
│   ├── api/             # API clients
│   └── utils/           # Helper functions
├── models/               # MongoDB models
├── services/             # Business logic services
├── types/                # TypeScript type definitions
└── public/              # Static assets
```

## 🎨 Design System

### Color Palette

**Primary (Terracotta/Orange)** - Inspired by Moroccan architecture
- Main: `#ee751d`

**Secondary (Blue)** - Mediterranean & Atlas sky
- Main: `#0ea5e9`

**Sahara (Desert Sands)**
- Main: `#be934f`

**Atlas (Mountain Blues)**
- Main: `#4e80a0`

### Typography
- **Display Font**: Playfair Display (elegant, heritage)
- **Body Font**: Inter (modern, readable)
- **Arabic Font**: Cairo (optimized for Arabic script)

## 🗄️ Database Schema

### Main Collections
- **Users** - Travelers, providers, admins
- **Offers** - Tourism experiences and services
- **Bookings** - Reservation records
- **Reviews** - Ratings and feedback
- **Messages** - Chat conversations
- **Itineraries** - AI-generated travel plans

See detailed schemas in `/models` directory.

## 🤖 AI Features

### 1. Recommendations Engine
- Content-based filtering (similar offers)
- Collaborative filtering (user preferences)
- Real-time personalization

### 2. Itinerary Generator
- Input: duration, budget, interests, cities
- Output: Day-by-day optimized travel plan
- Integration with LLM (GPT-4/Claude)

### 3. Multilingual Chatbot
- Specialized in Morocco tourism
- Auto-translation FR/EN/AR/ES/DE
- Escalation to human support

## 🌐 Internationalization

Supported languages:
- 🇫🇷 French
- 🇬🇧 English  
- 🇸🇦 Arabic (with RTL support)
- 🇪🇸 Spanish
- 🇩🇪 German

## 🗺️ Roadmap

### V1 (MVP) - Months 1-3
- [x] Core platform architecture
- [x] Search and booking flow
- [x] Provider onboarding
- [x] Basic recommendations
- [ ] Payment integration
- [ ] KYC verification
- [ ] Review system

### V1.5 - Months 4-6
- [ ] AI itinerary generator
- [ ] Advanced recommendations
- [ ] Mobile app (React Native)
- [ ] B2B agency portal
- [ ] Premium services

### V2 - Months 7-12
- [ ] NFT certificates
- [ ] Computer vision
- [ ] AR experiences
- [ ] Blockchain loyalty
- [ ] Expansion to other countries

## 📄 Documentation

For complete product strategy, design, and technical specifications, see:
- `01_PRODUCT_VISION_STRATEGY.md` - Product vision, personas, roadmap
- Additional documentation files for UX/UI, architecture, AI/ML, and marketing

---

**Built with ❤️ for authentic Moroccan experiences**
