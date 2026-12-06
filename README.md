# TCS Tracking Portal — Independent Courier Tracking Portal

An independent, fast, SEO-optimized, mobile-responsive parcel tracking portal and logistics information directory built for the domain **[tcstracking.org](https://tcstracking.org)**.

> **IMPORTANT DISCLAIMER:**  
> **tcstracking.org** is an independent third-party informational website. This portal is **NOT** affiliated with, endorsed by, authorized by, sponsored by, or representing **TCS (Pvt) Limited** or **TCS Express**. The name "TCS" and associated marks are registered trademarks of their respective owners. Mentions on this site are solely for nominative identification purposes to assist consumers in tracking their lawful shipments.

---

## 1. PROJECT FEATURES\n\n**Live API status:** TCS API credentials, exact tracking URL, authentication headers, request format, and response schema must be obtained from TCS. The adapter in this project is a starting template and must be matched to the actual authorized API documentation before enabling live mode. No live tracking is available by default.\n

- **Instant Consignment Lookup:** Enter an 8 to 15-digit CN number to check parcel delivery status.
- **Chronological Timeline:** Visual progression tracking through Booked, Picked Up, In Transit, Arrived at Destination Hub, Out for Delivery, and Delivered.
- **Modular Tracking Integration Architecture:** Pluggable adapter interface (`ITrackingProvider`) allowing instant switching between Development/Mock mode and Enterprise Authorized API mode.
- **Transparent Mock/Demo Notice:** When official live API credentials are not set, mock mode is clearly flagged to users so no simulated data is ever misrepresented as live tracking information.
- **Comprehensive Informational Content:** Deep, human-readable SEO guides covering consignment numbers, courier terminology, delay resolution, and FAQ structured data.
- **Privacy by Design:** Zero permanent storage of personal consignment numbers or recipient information. Recent searches are retained exclusively in the client's browser `localStorage`.
- **Performance & Security:** Server-side rate limiting, HTTP security headers, Next.js Server Components, responsive Tailwind CSS styling, and Cloudflare CDN/SSL integration.

---

## 2. TECHNOLOGY STACK

- **Frontend:** Next.js (App Router), React.js, TypeScript, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Next.js Route Handlers (`app/api/track/route.ts`, `app/api/contact/route.ts`)
- **Validation & Rate Limiting:** Sliding window in-memory rate limiter, strict regex and length sanitizers
- **Architecture Pattern:** Provider Factory & Strategy Pattern (`lib/tracking/`)
- **Hosting & Infrastructure:** DigitalOcean VPS (Ubuntu), Cloudflare (DNS, WAF, SSL Full Strict), Nginx reverse proxy, PM2 process management

---

## 3. PROJECT DIRECTORY STRUCTURE

```
tcstracking-group/
├── app/
│   ├── api/
│   │   ├── contact/
│   │   │   └── route.ts          # Contact inquiry API endpoint with rate limiting
│   │   └── track/
│   │       └── route.ts          # POST /api/track with rate limiting & provider delegation
│   ├── about/
│   │   └── page.tsx              # About portal & non-affiliation disclosure
│   ├── contact/
│   │   ├── page.tsx              # Contact page server metadata
│   │   └── ContactClient.tsx     # Client-side form & official helpline directory
│   ├── faq/
│   │   └── page.tsx              # Searchable FAQ page with structured data
│   ├── privacy-policy/
│   │   └── page.tsx              # GDPR/CCPA compliant privacy policy
│   ├── terms/
│   │   └── page.tsx              # Terms and conditions of service
│   ├── track/
│   │   ├── page.tsx              # Dedicated tracking page server metadata
│   │   └── TrackClient.tsx       # Dedicated tracking client & recent searches
│   ├── tracking-guide/
│   │   └── page.tsx              # Comprehensive educational courier guide
│   ├── globals.css               # Tailwind CSS base styles & custom palette
│   ├── layout.tsx                # Root layout with WebSite & Organization JSON-LD
│   ├── page.tsx                  # Homepage with Hero, How-To, Features, SEO & FAQ
│   ├── robots.ts                 # /robots.txt generation
│   └── sitemap.ts                # /sitemap.xml generation
├── components/
│   ├── DisclaimerBanner.tsx      # Top independent disclaimer bar
│   ├── FAQ.tsx                   # Interactive FAQ accordion with FAQPage Schema
│   ├── Features.tsx              # Core features grid
│   ├── Footer.tsx                # Footer with navigation & legal disclaimers
│   ├── Header.tsx                # Navigation header with original brand logo
│   ├── Hero.tsx                  # Hero section with primary H1 & search integration
│   ├── HowToTrack.tsx            # 3-step tracking instructions
│   ├── SEOContent.tsx            # Semantic NLP-optimized educational content
│   ├── TrackingForm.tsx          # Real-time validated search form with demo numbers
│   ├── TrackingResult.tsx        # Shipment metrics, status badges & progress bar
│   └── TrackingTimeline.tsx      # Chronological checkpoint scan history
├── lib/
│   ├── tracking/
│   │   ├── mock-provider.ts      # Development provider with clearly labeled test data
│   │   ├── tcs-provider.ts       # Production adapter for authorized TCS API
│   │   ├── tracking-provider.ts  # Provider factory (switches between mock & live)
│   │   └── tracking-types.ts     # TypeScript interfaces for tracking data
│   ├── rate-limit.ts             # In-memory sliding window rate limiter
│   └── validation.ts             # CN number validation & sanitization logic
├── public/                       # Static public assets
├── .env.example                  # Environment configuration template
├── DEPLOYMENT.md                 # DigitalOcean VPS & Cloudflare deployment manual
├── ecosystem.config.js           # PM2 cluster configuration
├── next.config.mjs               # Next.js security headers & optimization
├── nginx.conf                    # Nginx reverse proxy & rate limiting config
├── package.json                  # Dependencies and build scripts
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind CSS configuration with brand colors
└── tsconfig.json                 # TypeScript strict configuration
```

---

## 4. API ARCHITECTURE & INTEGRATION

### `POST /api/track`

#### Request Payload:
```json
{
  "cnNumber": "7701234561"
}
```

#### Response Structure:
```json
{
  "success": true,
  "data": {
    "cnNumber": "7701234561",
    "serviceType": "Overnight Express (Domestics)",
    "status": "DELIVERED",
    "statusLabel": "Delivered Successfully",
    "bookingDate": "2026-11-24 10:15:00",
    "originCity": "Karachi",
    "destinationCity": "Lahore",
    "lastUpdate": "2026-11-25 13:45:00",
    "estimatedDelivery": "Delivered on Nov 25, 2026",
    "isMock": true,
    "providerNotice": "DEMO MODE NOTICE: This record contains sample test data...",
    "checkpoints": [ ... ]
  },
  "meta": {
    "provider": "MockTrackingProvider (Development Mode)",
    "isDemoMode": true,
    "timestamp": "2026-11-27T07:15:00.000Z",
    "disclaimer": "Independent portal. Not affiliated with TCS Express."
  }
}
```

### Quick Demo Test Numbers (Mock Mode):
- `7701234561`: Simulates **DELIVERED** status
- `7705551234`: Simulates **OUT FOR DELIVERY** status
- `7709876549`: Simulates **IN TRANSIT** status
- `0000000000`: Simulates **SHIPMENT NOT FOUND** (404 error handling)
- `9999999999`: Simulates **PROVIDER SERVICE UNAVAILABLE** (upstream error handling)

---

## 5. ENVIRONMENT VARIABLES

Configure these in `.env.local` (development) or `/var/www/tcstracking.org/.env` (production):

```env
# Application
NEXT_PUBLIC_SITE_URL=https://tcstracking.org
PORT=3000
NODE_ENV=production

# Tracking Provider Selection ('mock' or 'tcs')
TRACKING_PROVIDER=mock

# TCS Enterprise Authorized Tracking API (When TRACKING_PROVIDER=tcs)
TCS_API_TRACK_URL=YOUR_AUTHORIZED_TCS_TRACKING_ENDPOINT
TCS_API_BEARER_TOKEN=your_authorized_key
TCS_API_BEARER_TOKEN=your_authorized_secret
TCS_API_TIMEOUT_MS=8000
```

---

## 6. LOCAL DEVELOPMENT & TESTING

### Install Dependencies:
```bash
npm install
```

### Run Local Development Server:
```bash
npm run dev
```
Navigate to `http://localhost:3000`.

### Production Build & Verification:
```bash
npm run build
npm run start
```

---

## 7. PRODUCTION DEPLOYMENT

Refer to [`DEPLOYMENT.md`](./DEPLOYMENT.md) for full instructions on setting up:
1. DigitalOcean Ubuntu VPS droplet.
2. Cloudflare DNS, Full (Strict) SSL, and WAF rules.
3. PM2 Process Manager in cluster mode.
4. Nginx reverse proxy with rate limiting and HTTP/2.


## TrackEase / RapidAPI configuration
Set `TRACKING_PROVIDER=trackease` and `RAPIDAPI_KEY` in the server `.env.local`. The key must be a newly rotated key from RapidAPI. The integration uses POST to the TrackEase host with courier slug `tcs-courier` and the CN number in the URL path. The provider response is mapped defensively; actual fields shown depend on the response returned by TrackEase.
