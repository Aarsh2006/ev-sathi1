# EV-Sathi Design Guidelines

## Design Approach

**Primary Strategy**: Hybrid approach combining Material Design principles with inspiration from trusted Indian service platforms (Urban Company, Ola) and international leaders (Uber, TaskRabbit).

**Core Principles**:
- Trust-first design with transparent information hierarchy
- Mobile-first for India's smartphone-dominant market
- Speed and clarity over decorative elements
- Cultural familiarity through recognizable patterns

## Typography

**Font Families**:
- Primary: Inter (via Google Fonts) - modern, highly legible
- Secondary: Poppins (via Google Fonts) - friendly, Indian-friendly letterforms

**Hierarchy**:
- Hero Headlines: text-4xl to text-6xl, font-bold
- Section Headers: text-2xl to text-3xl, font-semibold
- Card Titles: text-lg to text-xl, font-semibold
- Body Text: text-base, font-normal
- Captions/Meta: text-sm, font-normal
- Buttons/CTAs: text-base, font-medium

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, space-y-8, py-12, mt-16)

**Grid Structure**:
- Container: max-w-7xl for main content areas
- Workshop/Technician Cards: grid with 1 column mobile, 2 columns tablet, 3 columns desktop
- Dashboard: 12-column grid system for data displays
- Consistent section padding: py-12 mobile, py-16 tablet, py-20 desktop

## Component Library

### Navigation
- Sticky header with logo, navigation links, emergency SOS button (always visible, prominent)
- Mobile: Hamburger menu with slide-in drawer
- Desktop: Horizontal navigation with dropdowns for service types
- Workshop/Technician dashboards: Sidebar navigation with collapsible sections

### Hero Section (Marketing Pages)
- Full-width hero with large background image showing EV workshop/technician in action
- Overlay with gradient for text legibility
- Primary CTA: "Book Service Now" and secondary "Emergency Help" with blurred backgrounds
- Trust indicators below fold: "10,000+ EVs Serviced" with icons

### Booking Interface
- Multi-step wizard: Service Type → Workshop Selection → Slot Selection → Confirmation
- Progress indicator at top showing current step
- Service type cards with icons: Regular Service, Battery Check, Emergency Repair, Parts Request
- Workshop cards with: Image, name, rating (stars), distance, availability status badge, pricing indicator
- Real-time slot calendar with unavailable times grayed out
- Prominent "Book Now" button at each decision point

### Workshop Dashboard
- Left sidebar: Navigation (Jobs, Calendar, Analytics, Parts, Settings)
- Main area: Job queue cards showing customer name, EV model, service type, urgency badge, assign technician button
- Calendar view with color-coded job types
- Analytics: Cards showing daily bookings, revenue, average rating with trend indicators
- Capacity indicator: Visual bar showing current load vs. capacity with warning states

### Technician App Interface
- Bottom tab navigation: Jobs, Earnings, Profile, Training
- Job cards: Customer location map thumbnail, EV details, estimated time, earnings highlight
- Accept/Decline prominent buttons
- Navigation integration with estimated arrival time
- Rating prompt after job completion

### Emergency Support
- Large red SOS button always accessible (floating action button on mobile)
- Emergency type selection: Breakdown, Battery Issue, Jumpstart, Towing
- Live location sharing indicator
- Technician dispatch status with real-time ETA
- Emergency contact numbers prominently displayed

### Parts Visibility Module
- Search bar with filters: Part type, EV model, location
- Availability grid: Workshop name, stock status (In Stock/Out of Stock/Low Stock badges), price, distance
- Request part button opening communication with workshop
- Estimated delivery timeframe

### Review System
- Star rating with half-star precision
- Photo upload for completed service
- Predefined tags: "Quick Service", "Fair Pricing", "Expert Technician", "Clean Facility"
- Workshop response section for transparency

### Trust Elements
- Verified badges (green checkmark) for certified technicians/workshops
- Service history timeline showing past bookings
- Transparent pricing breakdown before booking
- Customer testimonials carousel on landing page
- Partner logos (if any OEM partnerships)

## Icons
**Library**: Heroicons via CDN
- Service types, emergency icons, status indicators, navigation
- Consistent stroke width throughout

## Images
**Hero Section**: Full-width image (1920x1080) showing Indian EV workshop with technician working on electric scooter/car, bright, professional, trust-inspiring environment

**Workshop Cards**: Thumbnail images (400x300) of workshop exteriors/interiors

**Technician Profiles**: Professional headshots with verified badge overlay

**Service Type Cards**: Icon-based illustrations, no complex imagery needed

**Emergency Section**: Roadside assistance imagery showing towing truck or technician with EV

## Form Design
- Large touch-friendly inputs (min-h-12)
- Clear labels above fields
- Inline validation with helpful error messages
- Autofill support for phone numbers (Indian format +91)
- OTP input for verification with auto-detect
- Dropdown selections for EV models with search

## Accessibility
- WCAG AA contrast ratios minimum
- Focus states with visible outlines
- Keyboard navigation throughout booking flow
- Screen reader labels on all interactive elements
- Touch targets minimum 44px

## Marketing Landing Page Structure
1. **Hero**: Image-based with overlay, dual CTAs, trust badge strip
2. **Problem Statement**: 3-column grid with pain point cards (icons + text)
3. **Solution Features**: 2-column alternating layout with feature screenshots
4. **How It Works**: 4-step process with numbered cards
5. **Partner Workshops**: Carousel/grid of verified workshop logos
6. **Testimonials**: 3-column grid with customer photos and reviews
7. **Emergency Support CTA**: Bold section with contrasting treatment, large SOS visual
8. **Footer**: Multi-column with quick links, download app CTAs, contact info, social media

**Vertical Rhythm**: py-16 between major sections on desktop, py-12 on mobile

This creates a trustworthy, efficient, mobile-optimized platform that feels familiar to Indian users while establishing EV-Sathi as a modern, reliable service network.