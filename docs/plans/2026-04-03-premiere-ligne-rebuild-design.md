# Premiere Ligne - Website Rebuild Design

## Goal

Rebuild premiereligne.pro as a modern Next.js 15 site for PREMIERE LIGNE SASU - a transport & moving company based in Cergy, France. The site must feel like a real French moving company, not an AI-generated template.

## Design Direction: Industriel Bold

### Color Palette - "Rouge Demenagement"

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | #991B1B | Identity, hero backgrounds, navbar brand |
| `accent` | #DC2626 | CTAs, badges, hover states, signal strips |
| `dark` | #292524 | Dark sections, footer, navbar |
| `light` | #FEFCE8 | Light sections, text on dark |
| `muted` | #78716C | Secondary text, borders |
| `white` | #FFFFFF | Pure white for contrast elements |

### Typography

- **Headings**: Space Grotesk (bold, geometric, industrial)
- **Body**: Inter (clean, readable)
- **Stats/Numbers**: Tabular nums

### Visual Elements

- Diagonal red accent strips between sections (like moving truck stripes)
- Left red border on service cards
- Subtle grid dot pattern backgrounds (industrial feel)
- Bold outline icons (lucide-react) - transport/signage style
- Hover effects with red slide-in

## Pages (7 pages, same structure as current site)

### 1. Accueil (`/fr`, `/en`, `/es`)

- **Hero**: Full-width dark bg, moving truck image with diagonal overlay, massive title, 2 CTAs
- **Services strip**: 4 horizontal cards (Local Moving, International Transport, Moving Kit, Storage) with red left border
- **Why us**: 2-col grid - stats (15+ years, 2000+ clients, 98% satisfaction) + team photo
- **Portfolio**: 6-photo grid with hover overlay
- **Testimonials**: Horizontal carousel (Embla)
- **CTA band**: Full-width red strip with strong CTA
- **FAQ**: Radix accordion with real questions

### 2. A Propos (`/fr/a-propos`)

- Compact hero + breadcrumb
- Company history timeline
- Team grid
- Animated stats counter band

### 3. Services (`/fr/services`)

- Compact hero + tabs for categories
- Moving section: step-by-step process with icons
- Transport section: coverage zones, cargo types
- Storage section: options and sizes

### 4. Demenagement (`/fr/demenagement`)

- Hero with full image
- 4-step visual process (Inspection -> Packing -> Transport -> Unpacking)
- Interactive pricing grid (4 packages: Eco, Standard, Silver, Prestige) with "Recommande" badge on Standard
- Coverage zone section

### 5. Transport (`/fr/transport`)

- Hero with fleet image
- Transport types grid (Parcels, Furniture, Pallets, International)
- Destinations: Africa (Cameroon) + Europe + France
- 3-step process (Deposit -> Transport -> Delivery)

### 6. Tarifs (`/fr/tarifs`)

- Compact hero
- 4-package pricing cards with feature lists, CTA buttons
- Comparative table (check/cross per feature per package)
- Pricing FAQ

### 7. Contact (`/fr/contact`)

- Compact hero
- 2-col layout: left = full contact form (name, email, phone, service type, date, addresses, volume, message), right = map + contact info

## Global Layout

- **Navbar**: Dark bg, sticky, logo left, nav center, language switcher + CTA right. Mobile: hamburger drawer.
- **Footer**: 4 columns (Logo+desc, Navigation, Services, Contact). Dark bg with red top strip.

## i18n Architecture

- Library: `next-intl`
- Route-based locales: `/fr/...`, `/en/...`, `/es/...`
- Files: `messages/fr.json`, `messages/en.json`, `messages/es.json`
- Auto-detect via Accept-Language header
- Manual switcher in navbar (FR/EN/ES codes)
- Default: `/` redirects to `/fr/`

## Interactive Features

1. **Quote Form** (Contact page): zod validation, service type selector, date picker, address fields, volume estimate
2. **Pricing Grid** (Demenagement + Tarifs): 4 comparative cards with hover expand, badges, feature lists
3. **Portfolio + Stats**: Photo grid with hover overlay, animated counter on scroll

## Components

| Component | Library/Approach |
|-----------|-----------------|
| Navbar | Custom with mobile drawer (vaul) |
| Hero | Custom with diagonal clip-path |
| ServiceCard | Custom Tailwind |
| PricingCard | Custom with framer-motion hover |
| TestimonialCarousel | embla-carousel-react |
| StepProcess | Custom with framer-motion |
| ContactForm | react-hook-form + zod |
| FAQAccordion | @radix-ui/react-accordion |
| StatsCounter | framer-motion useInView |
| PortfolioGrid | Custom CSS grid |
| CTABand | Custom full-width |
| Footer | Custom Tailwind |
| LanguageSwitcher | next-intl + custom dropdown |

## Stack

- Next.js 15 App Router
- TypeScript strict
- Tailwind CSS 4
- next-intl for i18n
- framer-motion for animations
- daisyUI for utility classes
- lucide-react for icons
- embla-carousel-react for carousels
- react-hook-form + zod for forms
- vaul for mobile drawer

## Company Info (real data)

- **Name**: PREMIERE LIGNE SASU
- **Address**: 31 avenue du nord, 95000 Cergy, France
- **Warehouse**: 244 Rue de l'ambassadeur, 95610 Eragny
- **Phone 1**: 09.53.17.12.14
- **Phone 2**: 06 95 14 99 74
- **Email**: contact@premiereligne.pro
- **Hours**: Monday-Friday, 8H-17H
- **Services**: Local/national moving, international transport (Cameroon, Africa), moving kits, storage

## Approach: Static Site (Approach A)

- No backend/database for V1
- Contact form sends via Next.js API route (can integrate email service later)
- All content in translation JSON files
- Static generation for all pages
- Deploy to Vercel
