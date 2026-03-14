Design a LOW- to MID-FIDELITY wireframe (clean, modern, friendly) for a NEW travel booking website focused on international tourists visiting Sri Lanka. It must NOT resemble Booking.com’s layout or IA. Use a distinct structure: “Trip-first planning” with a Shortlist + Trip Cart and a guided Trip Builder wizard.

STYLE & RULES
- No Booking.com branding, no similar visual layout patterns. Use a new brand name: “LankaVoyage” (placeholder).
- Use a simple, airy UI: lots of whitespace, clear headings, big readable touch targets.
- Use mostly grayscale wireframe with ONE accent color for primary CTAs only.
- Use Auto Layout everywhere possible. Create reusable components and name layers/frames clearly.
- Accessibility-first: clear labels (not placeholders as labels), visible error states, keyboard-friendly layout, readable contrast.

BREAKPOINTS
- Desktop 1440px (primary) with 12-col grid
- Mobile 375px for key screens (Home, Results, Detail, Checkout)

GLOBAL NAV (unique IA)
Header includes:
- Logo (LankaVoyage)
- Primary nav: Plan a Trip, Stays, Experiences, Safaris, Transport, Guides, Support
- Right side: Language selector, Currency selector, Sign in
- Persistent “Shortlist (count)” and “Trip Cart (count)” icons

CORE DIFFERENTIATOR (NOT OTA CLONE)
Make the experience “Trip-first”:
- Users build a trip plan (dates + interests + pace + budget)
- Then they browse stays/experiences/safaris that fit
- They can Shortlist items and add to Trip Cart
- Checkout confirms multiple items as one itinerary

REUSABLE COMPONENTS (create as components)
1) Header + subnav
2) Trip Wizard Card (step-by-step)
3) Search Bar (Destination + Date Range + Travelers) with inline helper text
4) Filter Chips Row (Top 6 filters as chips) + “All filters” drawer/modal
5) Result Card (large thumbnail placeholder, title, rating, key highlights, cancellation tag, price, CTA)
6) Compare Tray (bottom tray showing 2–3 selected items to compare)
7) Shortlist Side Panel (right panel on desktop, bottom sheet on mobile)
8) Trip Cart Summary (sticky summary with total + policies)
9) Review Snapshot Module (score + category bars + 2 snippets)
10) Policy Chips (Free cancellation, Pay later, Breakfast, Pickup included)
11) Stepper (Trip Cart → Traveler Info → Payment → Confirmation)
12) Help Widget (floating “Need help?” opens support drawer)

CONTENT / DATA PLACEHOLDERS
- Destinations: Colombo, Kandy, Ella, Galle, Sigiriya, Yala, Mirissa
- Interests: Beaches, Wildlife, Culture, Hill Country, Adventure, Wellness
- Languages: English, German, French, Chinese
- Currencies: USD, EUR, GBP, AUD, INR
- Example experiences: Whale watching (Mirissa), Tea factory tour, Sigiriya entry, Yala safari, Kandy cultural show
- Transport: Airport pickup (CMB), private driver day hire

SCREENS (Create 12 desktop frames + 4 mobile frames) arranged left-to-right

DESKTOP SCREENS
1) Home (Trip-first landing)
   - Hero: “Plan Sri Lanka with confidence”
   - Trip Wizard (3 steps visible):
     Step 1: Dates + Travelers
     Step 2: Interests + Pace (Relaxed / Balanced / Fast)
     Step 3: Budget (Economy / Comfort / Luxury)
   - Below: “Popular routes” as horizontal cards (e.g., 7-day Cultural + Hills)
   - “Why book with us” trust strip: 24/7 support, verified guides, transparent pricing, secure payments
   - CTA: “Generate my trip plan”

2) Trip Plan Preview (Generated itinerary overview)
   - Left: Day-by-day outline (Day 1 Colombo, Day 2 Kandy, etc.)
   - Right: Map placeholder + travel time hints
   - Top controls: Adjust pace, swap destinations, add rest day
   - CTA: “Browse stays & experiences that match this plan”

3) Unified Browse Results (NOT booking.com list+map)
   - Top: Segmented tabs (Stays / Experiences / Safaris / Transport / Guides)
   - Left: Filter area (minimal): Price, Rating, “Free cancellation”, “Great for families”, “Near landmark”
   - Center: Large friendly cards (3 across grid on desktop)
   - Right: Shortlist panel (sticky) showing saved items + quick add to Trip Cart
   - Include “Compare” checkbox on cards → opens compare tray at bottom
   - Sorting: “Recommended for your pace” default (not price-first)

4) Stay Detail Page (friendly, story-like layout)
   - Large gallery placeholder, then key facts in 3-column cards:
     Location, What’s included, Cancellation policy
   - Section: “Best for you because…” (matches interests/pacing)
   - Rooms: 3 room cards with clear inclusions and one primary CTA per card
   - Reviews snapshot + “Read all reviews” link
   - Sticky right panel: selected room + total + “Add to Trip Cart”

5) Experience Detail Page (very detailed)
   - Highlights, duration, language options, pickup info
   - Map placeholder (start point + route)
   - Time slots selector
   - Inclusions/Exclusions
   - Clear cancellation policy block
   - CTA: “Add to Trip Cart”

6) Safari Detail Page (specialized)
   - Park selection (Yala / Udawalawe / Wilpattu) + season note placeholder
   - Vehicle type selector (shared jeep / private jeep)
   - Optional add-ons: naturalist guide, park tickets included
   - Risk level indicator (low/medium) + “What to bring” checklist
   - CTA: “Add to Trip Cart”

7) Transport Booking (Airport pickup & driver hire)
   - Airport pickup form:
     Airport, hotel/area, date/time, passengers, luggage, vehicle type
   - Transparent price breakdown
   - CTA: “Add to Trip Cart”

8) Guides Marketplace
   - Cards with guide photo placeholder, languages, certifications, reviews
   - Filters: language, availability, specialties (culture/safari/hiking)
   - Guide detail drawer/modal with “Hire for these days” calendar
   - CTA: “Add guide to Trip Cart”

9) Trip Cart (multi-item)
   - Stepper at top
   - Left: itinerary items grouped by day (stay, tour, safari, transport)
   - Each item has edit/remove and “Change date”
   - Right: Sticky summary:
     subtotal, taxes/fees, add-ons, total
     policy chips per item
   - CTA: “Continue to traveler info”

10) Checkout – Traveler Info
   - Simple form with strong labels:
     name, email, phone, nationality, passport no (optional), emergency contact
   - Inline validation states + helper text
   - CTA: “Continue to payment”

11) Checkout – Payment
   - Payment options (Card, PayPal placeholder, Apple Pay placeholder)
   - Currency confirmation + final total
   - Checkbox: agree to cancellation/refund policies
   - CTA: “Confirm booking”

12) Confirmation + Trips Dashboard entry
   - Booking reference, itinerary summary timeline
   - Buttons: “View Trips”, “Download PDF confirmation”, “Contact support”
   - Add “Next best action” cards:
     Add airport pickup, add eSIM info, read cultural etiquette

MOBILE FRAMES (375px)
A) Home (Trip Wizard as vertical steps)
B) Unified Results (filter chips + bottom sheet filters + shortlist bottom sheet)
C) Detail (sticky bottom CTA: “Add to Trip Cart”)
D) Trip Cart + Stepper (compact, one-column)

INTERACTIONS / PROTOTYPE LINKS
- Home → Generate my trip plan → Trip Plan Preview
- Trip Plan Preview → Browse matches → Unified Results
- Add to Shortlist → updates shortlist panel
- Add to Trip Cart → Trip Cart screen
- Trip Cart → Traveler Info → Payment → Confirmation
- Confirmation → Trips Dashboard area (can be same frame or a linked new section)

UX SAFETY / FRIENDLINESS REQUIREMENTS
- Every screen has one clear primary CTA.
- Always show cancellation and refund info as visible chips + a short summary.
- Prevent mistakes: confirm destructive actions (remove from cart), show “Undo”.
- Avoid cognitive overload: show top filters as chips; advanced filters in a drawer/modal.
- Use plain language labels and microcopy (tourists).
- Provide “Need help?” support widget visible on key pages.

OUTPUT
Create all frames, components, and clickable prototype links. Keep it wireframe-level but clean and user-friendly.