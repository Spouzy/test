# UX/UI DESIGN SPECIFICATION
## Rihla - Morocco Tourism Marketplace

---

## 1. INFORMATION ARCHITECTURE

### Global Navigation Structure

#### Main Navigation (Header)
```
Logo | Explore | How it Works | Become a Provider | [Search] | Language | Sign In | Get Started
```

#### Footer Sections
- **Explore**: Search Experiences, Destinations, Top Providers, Categories
- **Company**: About Us, How It Works, Blog, Press, Careers
- **Support**: Help Center, Safety, COVID-19, Contact, Sitemap
- **Legal**: Terms, Privacy, Cookies, Accessibility
- **Connect**: Social media links, Newsletter signup

### User Spaces

#### Traveler Space
- **Home/Dashboard**
- **Search & Discovery**
- **My Bookings**
- **My Favorites**
- **Messages**
- **My Itineraries**
- **Profile & Settings**
- **Support**

#### Provider Space
- **Provider Dashboard**
- **My Offers** (Create, Edit, Manage)
- **Calendar & Availability**
- **Bookings Management**
- **Messages**
- **Statistics & Analytics**
- **Payments & Billing**
- **Profile & Settings**

#### Admin Space (Backend)
- **Users Management**
- **Providers Management (KYC)**
- **Offers Moderation**
- **Bookings Overview**
- **Reviews Moderation**
- **Analytics & Reports**
- **Content Management**

---

## 2. ONBOARDING FLOWS

### Variant 1: Simple & Rapid (MVP)

**3 Screens, 60 seconds**

#### Screen 1: Welcome + User Type
```
┌─────────────────────────────────────┐
│  Welcome to Rihla! 🇲🇦              │
│  Let's personalize your journey     │
│                                     │
│  Who are you?                       │
│  ┌─────────────┐ ┌─────────────┐   │
│  │   👤        │ │   🏢        │   │
│  │ Individual  │ │   Agency    │   │
│  │  Traveler   │ │  /Operator  │   │
│  └─────────────┘ └─────────────┘   │
│                                     │
│              [Next →]               │
└─────────────────────────────────────┘
```

#### Screen 2: Experience Level
```
┌─────────────────────────────────────┐
│  What type of experience?           │
│                                     │
│  ┌─────────────┐ ┌─────────────┐   │
│  │     ⭐      │ │     ❤️      │   │
│  │  High-End   │ │ Accessible  │   │
│  │   /Luxury   │ │ All Budgets │   │
│  │  200-500€+  │ │  30-150€    │   │
│  └─────────────┘ └─────────────┘   │
│                                     │
│       [← Back]      [Next →]        │
└─────────────────────────────────────┘
```

#### Screen 3: Interests
```
┌─────────────────────────────────────┐
│  What interests you? (select all)   │
│                                     │
│  🏔️ Adventure  🎨 Culture          │
│  🍽️ Gastronomy  🧘 Wellness        │
│  🏜️ Desert     🏄 Beach & Surf     │
│  🏺 Crafts      🌿 Nature           │
│                                     │
│       [← Back]  [Start Exploring]   │
└─────────────────────────────────────┘
```

**CTA**: "Start Exploring" → Redirect to personalized search results

---

### Variant 2: Rich & Immersive

**5 Screens, visual storytelling, 2-3 minutes**

#### Screen 1: Animated Hero
- Full-screen video/animation (Marrakech medina, desert dunes, Atlas mountains)
- Overlay text: "Your Authentic Moroccan Journey Begins Here"
- **[Get Started]** button

#### Screen 2: Values Showcase
```
Authentic       Premium        Sustainable
   🏛️              ⭐            🌱
 Local guides   5★ riads    Eco-responsible
```
- Swipeable cards explaining positioning
- **[Continue]**

#### Screen 3-4-5: Same as Variant 1 (User Type, Experience Level, Interests)

---

### Variant 3: Mobile-First Optimized

**Bottom sheet style, thumb-friendly**

- Appears as modal overlay on first visit
- Progress dots at top
- Large touch targets (min 48x48px)
- Swipe gestures to navigate
- "Skip for now" option always visible
- Auto-saves on each step (can resume later)

---

## 3. DETAILED SCREEN DESCRIPTIONS

### 3.1 Homepage

#### Hero Section
```
┌──────────────────────────────────────────────────────┐
│ [Header Nav: Logo | Links | Search | Profile]        │
├──────────────────────────────────────────────────────┤
│                                                       │
│         Discover the Real Morocco                     │
│         ════════════════════════                      │
│                                                       │
│ Connect with verified local providers for authentic   │
│ experiences, premium stays, and sustainable tourism   │
│                                                       │
│  ┌─────────────────────────────────────────────┐    │
│  │ 📍 Where?  │  🔍 What?  │    [Search] →     │    │
│  └─────────────────────────────────────────────┘    │
│                                                       │
│  Quick: [Desert Tours] [Riads] [Trekking] [Surf]    │
│                                                       │
└──────────────────────────────────────────────────────┘
```

**Components**:
- Animated gradient background (primary → secondary)
- Floating badge: "✨ Your Authentic Moroccan Journey"
- Search bar with autocomplete
- Quick filter pills

#### Features Section
```
┌─────────────────────────────────────┐
│  🛡️ Verified Providers              │
│  All KYC-checked with real reviews  │
├─────────────────────────────────────┤
│  🌍 Authentic Experiences           │
│  Direct connection with locals      │
├─────────────────────────────────────┤
│  ❤️ Sustainable Tourism             │
│  Support communities, eco-practices │
└─────────────────────────────────────┘
```

#### Popular Destinations (Grid)
```
┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐
│Marrak │ │ Fès   │ │Chefch │ │Essaou │
│156 exp│ │ 89 ex │ │67 exp │ │45 exp │
└───────┘ └───────┘ └───────┘ └───────┘
```
- Hover: Scale 1.05, shadow increase
- Background images with gradient overlay

#### Experience Categories
```
┌────────────────┐ ┌────────────────┐
│ 🐪 Desert Adv. │ │ 🎨 Cultural   │
│ 48 experiences │ │ 92 experience │
│      [→]       │ │      [→]      │
└────────────────┘ └────────────────┘
```

#### CTA Banner
- Gradient background (primary-600 → secondary-600)
- White text, large heading
- Dual CTAs: [Browse Experiences] [Become a Provider]

---

### 3.2 Search & Listing Page

#### Layout (Desktop)
```
┌─────────────────────────────────────────────────┐
│ Header with search bar                          │
├────────────┬────────────────────────────────────┤
│            │  [Grid View] [Map View]  Sort: ▼   │
│  FILTERS   │                                     │
│  ========  │  ┌──────┐ ┌──────┐ ┌──────┐       │
│            │  │Offer │ │Offer │ │Offer │       │
│  Type      │  │ Card │ │ Card │ │ Card │       │
│  □ Accom   │  └──────┘ └──────┘ └──────┘       │
│  □ Activity│                                     │
│            │  ┌──────┐ ┌──────┐ ┌──────┐       │
│  Price     │  │Offer │ │Offer │ │Offer │       │
│  ━━━━━━━━  │  │ Card │ │ Card │ │ Card │       │
│  50€ 500€  │  └──────┘ └──────┘ └──────┘       │
│            │                                     │
│  Labels    │         [Load More]                 │
│  □ Premium │                                     │
│  □ Local   │                                     │
│            │                                     │
│ [Apply]    │                                     │
└────────────┴────────────────────────────────────┘
```

#### Filters Panel (Sidebar, sticky)
- **Type**: Checkboxes (Accommodation, Activity, Transport, Circuit, Experience)
- **City/Region**: Dropdown multi-select
- **Dates**: Date range picker
- **Price Range**: Dual-handle slider (min-max)
- **Themes**: Checkboxes (Adventure, Culture, Gastronomy, Wellness, Desert, Beach, Crafts, Nature)
- **Languages**: Multi-select (FR, EN, AR, ES, DE)
- **Difficulty**: Radio (Easy, Moderate, Challenging)
- **Badges**: Checkboxes (Authentic, Premium, Sustainable, Local)
- **[Apply Filters]** button (sticky bottom)

#### Offer Card Component
```
┌─────────────────────────────┐
│  [Image with badges overlay]│  ← 🏛️ Authentic, ⭐ Premium
│  ⭐ 4.8 (127)              │  ← Rating (top-right)
├─────────────────────────────┤
│ 3-Day Desert Trek...        │  ← Title (2 lines max)
│ 📍 Merzouga, Sahara         │  ← Location
│ Description preview...      │  ← 2 lines
│ ⏱️ 3 days  👥 2-8 people   │  ← Meta info
│ ─────────────────────────── │
│ 85€ / person    [View →]  │  ← Price + CTA
└─────────────────────────────┘
```

**Interactions**:
- Hover: Shadow elevation, image zoom
- Click anywhere: Go to offer detail
- Heart icon (top-right): Add to favorites (authenticated)

#### Map View
- Split screen: Map (60%) | List (40%)
- Clustering markers for density
- Click marker: Show offer card popup
- Sync: Map updates when filters change

---

### 3.3 Offer Detail Page

#### Structure (Scroll sections)

**Hero Gallery**
```
┌────────────────────────────────────────┐
│  [Main Image - Full width, 500px]     │  ← Click: Open lightbox
│  [Thumbnail strip below]               │
└────────────────────────────────────────┘
```

**Title & Quick Info**
```
┌────────────────────────────────────────────────────┐
│  3-Day Desert Trek to Merzouga with Nomad Family   │
│  ⭐ 4.8 (127 reviews) · Merzouga, Sahara           │
│                                                     │
│  🏛️ Authentic  🌱 Sustainable  🤝 Local          │
│                                                     │
│  Hosted by Youssef · 🗣️ FR, EN, AR                │
└────────────────────────────────────────────────────┘
```

**Layout: 2 Columns**

**Left Column (8/12 width)**:
1. **Highlights** (Icons + short bullets)
2. **Full Description** (Expandable)
3. **What's Included / Excluded** (2-column list)
4. **Itinerary** (Day-by-day accordion)
5. **Languages Spoken**
6. **Difficulty & Requirements**
7. **Cancellation Policy**
8. **Location** (Embedded map)
9. **Reviews** (Sorted, filterable, pagination)

**Right Column (4/12 width, Sticky)**:
```
┌─────────────────────────────┐
│  From 85€ / person          │
│  ───────────────────────    │
│  📅 Select dates            │
│  [ Date Picker ]            │
│                             │
│  👥 Participants            │
│  Adults: [1 ▼]              │
│  Children: [0 ▼]            │
│                             │
│  Base price: 85€ x 1        │
│  Service fee: 8.50€         │
│  ─────────────────────      │
│  Total: 93.50€              │
│                             │
│  [Book Now]                 │
│  ───────────────────────    │
│  ❤️ Save  ✉️ Contact Host   │
└─────────────────────────────┘
```

**Booking Widget (Sticky)**:
- Date picker with availability calendar (blocked dates greyed)
- Participant selector
- Price breakdown (transparent)
- Prominent CTA: [Book Now]
- Secondary actions: Save to favorites, Contact provider

#### Reviews Section
```
┌────────────────────────────────────────┐
│  ⭐ 4.8 out of 5 · 127 reviews         │
│  ───────────────────────────────────   │
│  Accuracy: 4.9     Communication: 4.8  │
│  Value: 4.7        Experience: 4.9     │
│  ───────────────────────────────────   │
│                                        │
│  Filter: [All ▼] [Sort: Recent ▼]     │
│                                        │
│  👤 Clara · Oct 2024 · ⭐⭐⭐⭐⭐     │
│  "Amazing experience! Youssef was..."  │
│  [Photos if any]                       │
│  👍 Helpful (12)                       │
│                                        │
│  [Provider Response] (if any)          │
│  ───────────────────────────────────   │
│  [Load More Reviews]                   │
└────────────────────────────────────────┘
```

**Elements**:
- Verified badge (✓ Verified booking)
- Photos attached by reviewer
- Helpful votes
- Provider can respond
- Moderation: Report inappropriate

---

### 3.4 Booking Flow

#### Step 1: Offer Detail (see above)
- User clicks [Book Now]

#### Step 2: Booking Details
```
┌─────────────────────────────────────────┐
│  ← Back to offer                        │
│                                         │
│  Review Your Booking                    │
│  ════════════════════                   │
│                                         │
│  📅 Dates: Oct 15-17, 2024              │
│  👥 Participants: 2 adults              │
│                                         │
│  ✉️ Special Requests (optional)         │
│  [Textarea]                             │
│                                         │
│  📞 Contact Phone                       │
│  [Input]                                │
│                                         │
│  ─────────────────────────────────────  │
│  Base price: 85€ x 2  = 170€           │
│  Service fee:           17€             │
│  ═════════════════════                  │
│  Total:                 187€            │
│                                         │
│  [ ] I agree to terms and conditions    │
│                                         │
│  [Continue to Payment →]                │
└─────────────────────────────────────────┘
```

#### Step 3: Add-ons (Optional Upsells)
```
┌─────────────────────────────────────────┐
│  Enhance Your Experience                │
│  ════════════════════════                │
│                                         │
│  □ Travel Insurance (+12€)              │
│     Cancel anytime, full refund         │
│                                         │
│  □ Premium Assistance (+25€)            │
│     24/7 support, priority service      │
│                                         │
│  □ Flexible Cancellation (+15€)         │
│     Free cancellation up to 48h         │
│                                         │
│  [Skip]        [Add & Continue →]       │
└─────────────────────────────────────────┘
```

#### Step 4: Payment
```
┌─────────────────────────────────────────┐
│  Payment Details                        │
│  ═══════════════                        │
│                                         │
│  [Stripe Card Input Component]          │
│                                         │
│  🔒 Secure payment by Stripe            │
│  Your payment info is encrypted         │
│                                         │
│  ─────────────────────────────────────  │
│  Total to pay: 187€                     │
│                                         │
│  [Confirm & Pay]                        │
│                                         │
│  By confirming, you agree to the        │
│  cancellation policy and booking terms  │
└─────────────────────────────────────────┘
```

#### Step 5: Confirmation
```
┌─────────────────────────────────────────┐
│          ✅ Booking Confirmed!          │
│                                         │
│  Your booking reference:                │
│  RHL-2024-ABC123                        │
│                                         │
│  📧 Confirmation sent to your email     │
│                                         │
│  What's next?                           │
│  • The provider will contact you soon   │
│  • Check your dashboard for details     │
│  • Download your voucher                │
│                                         │
│  [View My Booking] [Back to Home]       │
└─────────────────────────────────────────┘
```

---

### 3.5 Messaging / Chat

#### Layout
```
┌─────────────┬──────────────────────────────┐
│             │  Youssef · Guide            │
│             │  🟢 Active 2h ago            │
│             ├──────────────────────────────┤
│ CONVERSATIONS│                              │
│             │  [Message thread]            │
│ 🟢 Youssef  │  You: "Is vegetarian meal   │
│    Guide    │  available?"                 │
│    2h ago   │  ─────────────────────       │
│             │  Youssef: "Yes, we can      │
│ ⚫ Hassan   │  prepare vegetarian..."      │
│    Driver   │  [Translated from Arabic]    │
│    1d ago   │                              │
│             │                              │
│ ⚫ Riad Dar  │  [Scroll up for history]    │
│    2d ago   │                              │
│             │                              │
│             ├──────────────────────────────┤
│             │  [Type message...]  [Send]   │
└─────────────┴──────────────────────────────┘
```

**Features**:
- Real-time updates (WebSocket)
- Read receipts (✓✓)
- Auto-translation toggle: "View original" / "Translate to [lang]"
- System messages (booking confirmed, payment received)
- Attachment support (images, PDFs)
- Quick replies for providers (templates)

---

### 3.6 Traveler Dashboard

#### Tabs Navigation
```
[My Bookings] [Favorites] [Itineraries] [Messages] [Profile]
```

#### My Bookings Tab
```
┌─────────────────────────────────────────────┐
│  My Bookings                                │
│  ═══════════                                │
│  Filter: [All ▼] [Upcoming] [Past] [Canc.] │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 🏜️ 3-Day Desert Trek                │   │
│  │ Oct 15-17, 2024 · 2 guests          │   │
│  │ Status: ✅ Confirmed                 │   │
│  │ [View Details] [Contact Host] [⋯]   │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  [Load More]                                │
└─────────────────────────────────────────────┘
```

**Booking Card Details**:
- Offer image thumbnail
- Title, dates, status badge
- Actions: View details, Contact, Cancel, Leave review (if past)

#### Favorites Tab
- Grid of saved offers
- [Remove from Favorites] action
- Quick book CTA

#### Itineraries Tab
- List of AI-generated or saved itineraries
- Status: Draft, Finalized, Booked
- [Edit] [Share] [Book All]

---

### 3.7 Provider Dashboard

#### Overview Tab
```
┌─────────────────────────────────────────────┐
│  Welcome back, Youssef!                     │
│                                             │
│  Quick Stats (This Month)                   │
│  ┌───────────┐ ┌───────────┐ ┌──────────┐  │
│  │ Views     │ │ Bookings  │ │ Revenue  │  │
│  │ 234 ↑12% │ │ 8 ↑2     │ │ 680€ ↑   │  │
│  └───────────┘ └───────────┘ └──────────┘  │
│                                             │
│  Pending Actions                            │
│  • 2 new booking requests                   │
│  • 1 message unread                         │
│  • Update your calendar for December        │
│                                             │
│  Recent Bookings                            │
│  [List of latest bookings]                  │
└─────────────────────────────────────────────┘
```

#### My Offers Tab
```
┌─────────────────────────────────────────────┐
│  My Offers                    [+ New Offer] │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 🏜️ 3-Day Desert Trek               │   │
│  │ Status: 🟢 Published                │   │
│  │ Views: 234 | Bookings: 8 | 4.8★    │   │
│  │ [Edit] [Duplicate] [Pause] [⋯]     │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  [Load More]                                │
└─────────────────────────────────────────────┘
```

**Offer Creation Form** (Multi-step):
1. **Basic Info**: Title, Type, Description, Photos/Videos
2. **Location**: City, Region, Map pin
3. **Pricing**: Price, Currency, Unit (per person/night/group)
4. **Details**: Duration, Capacity, Languages, Difficulty, Inclusions/Exclusions
5. **Themes & Tags**: Categories, Badges (Authentic, Premium, Sustainable, Local)
6. **Availability**: Calendar or On Request
7. **Preview & Publish**

#### Calendar Tab
- Month/Week/Day views
- Color-coded bookings
- Block dates (unavailable)
- Sync with external calendars (iCal)

#### Statistics Tab
- Charts: Views over time, Booking funnel, Revenue trends
- Conversion rate (views → bookings)
- Average rating trend
- Traffic sources

---

## 4. DESIGN SYSTEM

### Color Palette (Full Spectrum)

#### Primary - Terracotta/Orange
```
50:  #fef6ee - Very light backgrounds
100: #fdecd6 - Hover states, light accents
200: #fad5ac
300: #f6b878
400: #f19142
500: #ee751d - Main brand color (buttons, links, CTAs)
600: #df5a13 - Hover/active states
700: #b94412
800: #933616
900: #762f15 - Deep, rich accents
950: #401509 - Text on light backgrounds
```

#### Secondary - Blue (Atlas Sky)
```
500: #0ea5e9 - Secondary CTAs, info badges
600: #0284c7 - Hover states
```

#### Accent - Yellow/Gold
```
500: #eab308 - Highlights, badges, special offers
```

#### Sahara - Desert Sands
```
50:  #faf8f3 - Warm backgrounds
500: #be934f - Warm accents, desert-related content
```

#### Atlas - Mountain Blues
```
500: #4e80a0 - Cool accents, mountain-related content
```

#### Neutrals (Grays)
```
50:  #f9fafb - Page backgrounds
100: #f3f4f6 - Card backgrounds
200: #e5e7eb - Borders
300: #d1d5db - Disabled states
400: #9ca3af - Placeholder text
500: #6b7280 - Secondary text
600: #4b5563 - Body text
700: #374151 - Headings
800: #1f2937
900: #111827 - Primary text
```

#### Semantic Colors
```
Success: #10b981 (green)
Warning: #f59e0b (amber)
Error: #ef4444 (red)
Info: #3b82f6 (blue)
```

---

### Typography

#### Font Families
```css
--font-display: 'Playfair Display', Georgia, serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-arabic: 'Cairo', system-ui, sans-serif;
```

#### Scale (Desktop)
```
h1: 4rem (64px)   - Hero headings
h2: 3rem (48px)   - Section headings
h3: 2rem (32px)   - Subsection headings
h4: 1.5rem (24px) - Card titles
h5: 1.25rem (20px)
h6: 1rem (16px)
Body: 1rem (16px)
Small: 0.875rem (14px)
XSmall: 0.75rem (12px)
```

#### Weights
```
Light: 300
Regular: 400
Medium: 500
Semibold: 600
Bold: 700
Extrabold: 800
```

---

### Component Library

#### Button Variants
```
Primary: bg-primary-600, text-white, hover:bg-primary-700
Secondary: bg-secondary-600, text-white
Outline: border-primary-600, text-primary-600, hover:bg-primary-50
Ghost: text-gray-700, hover:bg-gray-100
Danger: bg-red-600, text-white
```

**Sizes**: `sm` (32px), `md` (40px), `lg` (48px)

**States**: Default, Hover, Active, Disabled, Loading

#### Cards
```
Offer Card:
- Border radius: 0.75rem (moroccan)
- Shadow: moroccan (custom)
- Padding: 1rem
- Hover: shadow-moroccan-lg, scale(1.02)

Info Card:
- White background
- Border: 1px gray-200
- Padding: 1.5rem
```

#### Badges
```
Authentic: 🏛️ bg-sahara-100, text-sahara-700
Premium: ⭐ bg-accent-100, text-accent-700
Sustainable: 🌱 bg-green-100, text-green-700
Local: 🤝 bg-atlas-100, text-atlas-700
```

#### Form Elements
```
Input:
- Border: 1px gray-300
- Radius: 0.5rem
- Focus: ring-2 ring-primary-500
- Padding: 0.5rem 0.75rem

Checkbox/Radio:
- Primary color
- Rounded (checkbox: 0.25rem, radio: full)

Select:
- Same as input
- Dropdown icon (chevron-down)
```

#### Modal/Dialog
```
Overlay: bg-black/50, backdrop-blur-sm
Content: bg-white, rounded-moroccan, shadow-moroccan-lg
Max-width: 600px (dialog), 900px (large modal)
Padding: 2rem
Close button: top-right, text-gray-400 hover:text-gray-600
```

#### Toast/Notification
```
Position: Top-right (desktop), Bottom (mobile)
Variants: Success (green), Error (red), Info (blue), Warning (amber)
Auto-dismiss: 5s (configurable)
Animation: Slide-in from right
```

---

### Iconography

**Icon Library**: Lucide React (consistent, modern, open-source)

**Common Icons**:
- Search: `Search`
- Location: `MapPin`
- User: `User`
- Calendar: `Calendar`
- Heart (favorite): `Heart`
- Star (rating): `Star`
- Message: `MessageCircle`
- Settings: `Settings`
- Menu: `Menu`
- Close: `X`
- Check: `Check`
- Arrow: `ArrowRight`, `ChevronDown`

**Size Scale**: 16px (sm), 20px (md), 24px (lg), 32px (xl)

---

### Photography Style

**Aesthetic**:
- Warm, natural lighting
- Authentic, candid moments (not overly staged)
- Focus on people, local culture, landscapes
- Rich colors (terracotta, blues, golds)
- High resolution (min 1920x1080)

**Content**:
- Travelers interacting with locals
- Moroccan landscapes (desert, mountains, medinas)
- Traditional architecture (riads, kasbahs)
- Cultural activities (cooking, crafts, music)
- Local faces and craftsmanship

**Avoid**:
- Generic stock photos
- Overly touristy scenes
- Cold/desaturated tones
- Cluttered compositions

---

## 5. ACCESSIBILITY

### WCAG 2.1 AA Compliance

#### Color Contrast
- Text on backgrounds: Minimum 4.5:1 ratio
- Large text (18pt+): Minimum 3:1 ratio
- Interactive elements: Minimum 3:1 against adjacent colors

#### Keyboard Navigation
- All interactive elements focusable (Tab order logical)
- Focus indicators visible (ring-2 ring-primary-500)
- Skip links (Skip to main content)
- Escape closes modals

#### Screen Readers
- Semantic HTML (nav, main, aside, article, section)
- ARIA labels for icons/buttons without text
- Image alt text descriptive
- Form labels properly associated

#### Responsive Text
- Base font-size: 16px
- Support browser zoom up to 200%
- Line height: 1.5 minimum (1.6 for body text)

---

## 6. MOBILE-FIRST (PWA)

### Breakpoints
```
Mobile: 0-639px
Tablet: 640-1023px
Desktop: 1024px+
Large: 1280px+
```

### Mobile Adaptations

#### Navigation
- Hamburger menu (bottom bar on mobile)
- Bottom navigation tabs (Home, Search, Messages, Profile)
- Sticky search bar

#### Cards
- Full-width on mobile (no grid)
- Vertical scrolling
- Swipeable galleries

#### Forms
- Larger touch targets (min 48x48px)
- Native inputs (date picker, select)
- Autofocus on input fields
- Sticky CTAs (bottom of screen)

#### Modals
- Full-screen on mobile
- Slide-up animation
- Close gesture (swipe down)

---

## 7. INTERNATIONALIZATION (i18n)

### RTL Support (Arabic)
- Mirror layout: sidebar right, text-align: right
- Icons flip: arrows, chevrons
- Preserve: numbers, brand logos
- Test: All screens in RTL mode

### Language Switcher
- Globe icon in header
- Dropdown: 🇫🇷 Français, 🇬🇧 English, 🇸🇦 العربية, 🇪🇸 Español, 🇩🇪 Deutsch
- Persist selection (localStorage + cookie)

### Currency
- Default: EUR (Morocco targets European travelers)
- Selectable: USD, MAD, GBP
- Display: Localized format (e.g., 1.234,56 € for FR)

---

## 8. WIREFRAMES (Low-Fidelity)

### Homepage (Desktop)
```
┌────────────────────────────────────────┐
│ [HEADER NAV]                           │
├────────────────────────────────────────┤
│                                        │
│        [HERO SECTION]                  │
│        Large heading                   │
│        [Search Bar]                    │
│        [Quick Filters]                 │
│                                        │
├────────────────────────────────────────┤
│    [FEATURES ROW]                      │
│    [Icon] [Icon] [Icon]                │
├────────────────────────────────────────┤
│    [DESTINATIONS GRID]                 │
│    [Card][Card][Card][Card][Card]      │
├────────────────────────────────────────┤
│    [EXPERIENCE CATEGORIES]             │
│    [Card][Card][Card][Card]            │
├────────────────────────────────────────┤
│    [CTA BANNER]                        │
│    [Button] [Button]                   │
├────────────────────────────────────────┤
│ [FOOTER]                               │
└────────────────────────────────────────┘
```

### Search Page (Desktop)
```
┌────────────────────────────────────────┐
│ [HEADER]                               │
├──────────┬─────────────────────────────┤
│          │ [View Toggle] [Sort]        │
│ FILTERS  │                             │
│ ──────── │ [Offer][Offer][Offer]       │
│ Type     │ [Offer][Offer][Offer]       │
│ Price    │ [Offer][Offer][Offer]       │
│ Badges   │                             │
│          │ [Pagination]                │
│ [Apply]  │                             │
└──────────┴─────────────────────────────┘
```

### Offer Detail (Desktop)
```
┌────────────────────────────────────────┐
│ [HEADER]                               │
├────────────────────────────────────────┤
│ [IMAGE GALLERY]                        │
├────────────────┬───────────────────────┤
│ Title & Badges │ [BOOKING WIDGET]      │
│ Host info      │ Price                 │
│                │ Date picker           │
│ Description    │ Participants          │
│ Highlights     │ Total                 │
│ Included       │ [Book Now]            │
│ Location Map   │                       │
│ Reviews        │                       │
└────────────────┴───────────────────────┘
```

### Provider Dashboard (Desktop)
```
┌────────────────────────────────────────┐
│ [HEADER]                               │
├──────────┬─────────────────────────────┤
│ SIDEBAR  │ [Overview Tab]              │
│ ──────── │                             │
│ Overview │ [Stats Cards]               │
│ Offers   │ [Quick Actions]             │
│ Calendar │ [Recent Bookings]           │
│ Messages │                             │
│ Stats    │                             │
└──────────┴─────────────────────────────┘
```

---

## 9. ANIMATIONS & MICRO-INTERACTIONS

### Transitions
- **Default duration**: 200ms
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-in-out)

### Hover Effects
- **Buttons**: Background color transition, slight shadow increase
- **Cards**: Scale(1.02), shadow elevation
- **Links**: Color change, underline slide-in

### Loading States
- **Skeleton screens**: Pulsing gray blocks (shimmer effect)
- **Spinners**: Rotating circle (primary color)
- **Progress bars**: Linear determinate (booking flow)

### Page Transitions
- **Route change**: Fade-in content (200ms)
- **Modal open**: Fade backdrop + scale content from 0.95 to 1
- **Drawer slide**: Slide-in from side (300ms)

---

## CONCLUSION

This UX/UI specification provides a comprehensive blueprint for building Rihla's interface. The design system is modern, accessible, and deeply rooted in Moroccan visual identity while maintaining international appeal.

**Next Steps**:
1. High-fidelity mockups in Figma
2. Interactive prototype for user testing
3. Component library implementation in React + Tailwind
4. Usability testing with target personas
5. Iterate based on feedback

All designs prioritize:
- **Usability**: Clear, intuitive navigation
- **Accessibility**: WCAG 2.1 AA compliant
- **Performance**: Optimized images, lazy loading
- **Delight**: Subtle animations, beautiful visuals
- **Trust**: Transparent pricing, verified badges, real reviews
