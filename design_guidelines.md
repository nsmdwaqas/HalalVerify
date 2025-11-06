# HalalVerify Design Guidelines

## Design Approach
**Hybrid Approach**: Drawing from Airbnb's trust-building patterns (verification badges, clean cards) combined with Material Design principles for dashboard components. The focus is on establishing credibility and trust through clear visual hierarchy and consistent verification indicators.

### Core Design Principles
1. **Trust-First**: Every design decision reinforces credibility and verification authenticity
2. **Mobile-Optimized**: Discovery happens on-the-go; mobile viewport is primary
3. **Clarity Over Decoration**: Information hierarchy guides users effortlessly
4. **Mosque Authority**: Visual prominence of mosque verification throughout

## Typography System
- **Primary Font**: Inter (Google Fonts) - clean, readable, professional
- **Secondary Font**: (Optional) Outfit for headings - slightly more distinctive
- **Scale**:
  - Hero Headlines: text-5xl md:text-6xl font-bold
  - Page Titles: text-3xl md:text-4xl font-bold
  - Section Headers: text-2xl font-semibold
  - Card Titles: text-lg font-semibold
  - Body Text: text-base leading-relaxed
  - Metadata/Labels: text-sm font-medium
  - Captions: text-xs

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 20, and 24
- Tight spacing: p-2, gap-2 (within components)
- Standard spacing: p-4, gap-4, mb-8 (between elements)
- Section padding: py-12 md:py-20, px-4 md:px-8
- Container max-width: max-w-7xl mx-auto

## Component Library

### Navigation
**Primary Header**
- Sticky top navigation with backdrop blur
- Logo left, nav links center, CTA buttons right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16 md:h-20
- Links: "Find Restaurants" | "For Mosques" | "For Restaurants" | Login/Signup

### Landing Page (`/`)
**Hero Section** (80vh min-height)
- Large hero image showing mosque architecture or halal food preparation with overlay
- Centered content with generous whitespace
- Headline: "Discover Mosque-Verified Halal Restaurants"
- Subheadline explaining verification process
- Primary CTA: "Find Restaurants Near Me" (large, prominent)
- Secondary CTA: "Request Verification" (outlined)
- Trust indicator: "X Restaurants Verified by Y Mosques"

**How It Works Section** (3-column grid on desktop)
- Icon + Title + Description cards
- Icons from Heroicons: MapPin, CheckBadge, QrCode
- Cards with subtle border, hover lift effect (translate-y-1)

**Trust Section** (2-column)
- Left: Large verification badge mockup with QR code
- Right: Bullet points of verification criteria
- "Verified by Local Mosques" badge prominence

**CTA Section**
- Split design: Mosque admins left | Restaurant owners right
- Each side with icon, headline, description, and CTA button
- Clear separation with vertical divider

### Restaurant Discovery (`/restaurants`)
**Map View**
- Full-width map container: h-[60vh] md:h-[70vh]
- Custom mosque-verified marker icons (green pin with mosque icon)
- Cluster markers for multiple nearby locations
- Side panel with filters (slide-in on mobile)

**Filters Panel**
- Sticky sidebar on desktop (w-80), bottom sheet on mobile
- Mosque selector dropdown
- Distance range slider
- "Only show verified" toggle (default on)

**List View** (below or beside map)
- Restaurant cards in grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card includes:
  - Restaurant image (aspect-video, rounded-lg)
  - Verification badge (top-right corner, absolute positioning)
  - Title, cuisine type, address snippet
  - "Verified by [Mosque Name]" with mosque icon
  - Distance from user
  - Hover: subtle shadow increase

### Restaurant Detail Page (`/restaurant/[id]`)
**Header Section**
- Full-width hero image with gradient overlay
- Restaurant name as h1 overlay (text-4xl md:text-5xl)
- Prominent verification badge (fixed top-right on desktop)

**Main Content** (2-column on desktop, stacked on mobile)
- Left column (w-2/3):
  - Restaurant info cards with icons (address, phone, hours)
  - Image gallery grid
  - About section
- Right column (w-1/3, sticky):
  - Verification card (highlighted, border-2)
  - Mosque name and logo
  - Verification date
  - QR code to certificate (centered, size-32)
  - "View Certificate" button
  - Checklist summary with checkmarks

### Verification Request Form (`/request-verification`)
**Multi-step Form** (progress indicator at top)
- Step 1: Restaurant Details (name, cuisine type)
- Step 2: Location (Leaflet map with pin drop + address autocomplete)
- Step 3: Choose Mosque (cards with mosque images, radio selection)
- Step 4: Documentation (drag-drop file upload zones)
- Step 5: Review and Submit

**Form Field Design**
- Label above input (text-sm font-medium mb-2)
- Input fields: rounded-lg border-2 p-3 focus:border-2 focus:ring-4
- Helper text below: text-sm
- Required indicator: red asterisk

### Mosque Admin Dashboard (`/dashboard`)
**Sidebar Navigation** (fixed left on desktop, collapsible on mobile)
- Width: w-64
- Menu items with icons: Dashboard, Pending Requests, Verified Restaurants, Settings
- Active state: background fill + bold text

**Main Content Area**
- Page header with title and action button
- Stats cards row (grid-cols-1 md:grid-cols-3):
  - Total Verified
  - Pending Reviews
  - This Month
  - Each card: p-6, rounded-lg, shadow

**Pending Requests Table**
- Responsive table/card layout (table on desktop, cards on mobile)
- Columns: Restaurant | Submitted | Status | Actions
- Row actions: "Review" button (prominent)

**Review Modal/Page**
- Split view: Restaurant info left | Checklist right
- Checklist items with large checkboxes/toggles
- Photo gallery at top
- Comments textarea (h-32)
- Action buttons at bottom: "Approve" (primary) | "Request Changes" | "Reject" (outlined danger)

### Certificate Page (`/certificate/[id]`)
**Digital Certificate Design**
- Centered card on neutral background: max-w-2xl
- Certificate border with decorative corners
- Certificate header: Mosque logo + "Halal Verification Certificate"
- Main content in structured layout:
  - Restaurant name (text-3xl font-bold, centered)
  - "Verified by [Mosque Name]" (text-xl)
  - Verification date and ID
  - Checklist summary with green checkmarks
  - QR code (bottom center, size-32)
- "Print Certificate" button
- Share buttons (WhatsApp, Email)

### Authentication Pages
**Login/Signup Forms**
- Centered card: max-w-md
- Logo at top
- Form fields with consistent spacing (gap-4)
- "Continue with Email" primary button
- Role selector (tabs): User | Restaurant Owner | Mosque Admin
- Divider with "or" text
- Social auth options (if needed later)

## Images
**Hero Image**: Wide shot of mosque exterior or halal restaurant kitchen with professional food preparation - conveys trust and authenticity (h-[80vh] with gradient overlay)
**Restaurant Cards**: Aspect-video food/interior photos showing dining atmosphere
**Mosque Logos**: Square format, placed consistently in verification badges
**Certificate Background**: Subtle geometric Islamic pattern (very low opacity)
**Dashboard**: No decorative images, focus on data and functionality

## Verification Badge Design
- Green outlined badge with mosque icon
- Text: "Verified by [Mosque Name]"
- Appears consistently: top-right on cards, inline on detail pages
- Size: Small (badge-sm) on cards, Large (badge-lg) on detail pages
- Always includes mosque icon from Heroicons (BuildingLibrary)

## Interactive Elements
**Buttons**
- Primary: Solid fill, rounded-lg, px-6 py-3, font-semibold
- Secondary: Outlined with 2px border, same padding
- Icon buttons: Square aspect, p-3, rounded-lg
- Button groups: gap-3

**Form Controls**
- Consistent height: h-12
- Rounded corners: rounded-lg
- Focus states: ring-4 with offset
- Disabled state: opacity-50 cursor-not-allowed

## Accessibility
- All interactive elements: min touch target 44px
- Form labels always visible
- Error states with icon + message below input
- ARIA labels on all icon-only buttons
- Focus indicators visible on all interactive elements
- Semantic HTML throughout (nav, main, article, aside)

This design creates a trustworthy, mobile-first platform that emphasizes mosque verification authority while maintaining ease of use for all user types.