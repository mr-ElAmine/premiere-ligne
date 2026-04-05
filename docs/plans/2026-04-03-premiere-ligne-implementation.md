# Premiere Ligne Website Rebuild - Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild premiereligne.pro as a modern Next.js 15 site with i18n (FR/EN/ES), Industriel Bold style with "Rouge Demenagement" palette, 7 pages, interactive pricing and contact form.

**Architecture:** Next.js 15 App Router with `[locale]` dynamic segment for i18n via next-intl. Static generation for all pages. Custom Tailwind 4 theme. Reusable component library in `components/`. All content in translation JSON files.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS 4, next-intl, framer-motion, daisyUI, lucide-react, embla-carousel-react, react-hook-form + zod, Radix UI, vaul

---

## Task 1: Install next-intl + Configure Project Foundation

**Files:**
- Modify: `package.json` (add next-intl)
- Create: `next.config.ts` (replace next.config.mjs)
- Create: `i18n/routing.ts`
- Create: `i18n/request.ts`
- Create: `middleware.ts`
- Create: `app/[locale]/layout.tsx`
- Create: `app/[locale]/page.tsx`
- Delete: `app/layout.tsx`, `app/page.tsx`

**Step 1: Install next-intl**

Run: `pnpm add next-intl`

**Step 2: Create i18n routing config**

Create `i18n/routing.ts`:
```ts
import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en', 'es'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/about': {
      fr: '/a-propos',
      en: '/about',
      es: '/acerca'
    },
    '/services': {
      fr: '/services',
      en: '/services',
      es: '/servicios'
    },
    '/moving': {
      fr: '/demenagement',
      en: '/moving',
      es: '/mudanza'
    },
    '/transport': {
      fr: '/transport',
      en: '/transport',
      es: '/transporte'
    },
    '/pricing': {
      fr: '/tarifs',
      en: '/pricing',
      es: '/precios'
    },
    '/contact': {
      fr: '/contact',
      en: '/contact',
      es: '/contacto'
    }
  }
});
```

**Step 3: Create i18n navigation**

Create `i18n/navigation.ts`:
```ts
import {createNavigation} from 'next-intl/navigation';
import {routing} from './routing';

export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
```

**Step 4: Create i18n request config**

Create `i18n/request.ts`:
```ts
import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
```

**Step 5: Create middleware**

Create `middleware.ts`:
```ts
import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
};
```

**Step 6: Update next.config.ts**

Create `next.config.ts`:
```ts
import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
```

**Step 7: Create locale layout**

Create `app/[locale]/layout.tsx`:
```tsx
import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {hasLocale} from 'next-intl';
import {routing} from '@/i18n/routing';
import '@/app/globals.css';
import {Navbar} from '@/components/layout/Navbar';
import {Footer} from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'PREMIERE LIGNE - Transports & Demenagements',
  description: 'Entreprise de transports, logistique et demenagements pro et particuliers',
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-screen bg-dark text-light antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

**Step 8: Create placeholder page**

Create `app/[locale]/page.tsx`:
```tsx
import {useTranslations} from 'next-intl';

export default function HomePage() {
  const t = useTranslations('HomePage');
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-4xl font-bold">{t('title')}</h1>
    </div>
  );
}
```

**Step 9: Create seed translation files**

Create `messages/fr.json`, `messages/en.json`, `messages/es.json` with basic structure (see Task 5).

**Step 10: Delete old root files**

Remove `app/layout.tsx` and `app/page.tsx`.

**Step 11: Verify build**

Run: `pnpm build`
Expected: Build succeeds with locale routing configured.

**Step 12: Commit**

```bash
git add -A
git commit -m "feat: configure next-intl i18n with FR/EN/ES routing"
```

---

## Task 2: Configure Tailwind Theme + Fonts

**Files:**
- Modify: `app/globals.css`
- Modify: `tailwind.config.ts` or CSS theme (Tailwind 4 uses CSS)

**Step 1: Configure Tailwind 4 theme in globals.css**

Update `app/globals.css` with custom theme tokens:
```css
@import "tailwindcss";

@theme {
  --color-primary: #991B1B;
  --color-primary-light: #B91C1C;
  --color-primary-dark: #7F1D1D;
  --color-accent: #DC2626;
  --color-dark: #292524;
  --color-dark-light: #44403C;
  --color-light: #FEFCE8;
  --color-light-dark: #FEF3C7;
  --color-muted: #78716C;
  --color-surface: #1C1917;

  --font-heading: "Space Grotesk", sans-serif;
  --font-body: "Inter", sans-serif;
}

body {
  font-family: var(--font-body);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
}
```

**Step 2: Add font imports to layout**

Add Google Fonts import for Space Grotesk + Inter in `app/[locale]/layout.tsx` head.

**Step 3: Verify colors render**

Run: `pnpm dev` and check the homepage renders with dark bg and light text.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: configure Tailwind theme with Rouge Demenagement palette"
```

---

## Task 3: Create Layout Components (Navbar + Footer)

**Files:**
- Create: `components/layout/Navbar.tsx`
- Create: `components/layout/Footer.tsx`
- Create: `components/layout/LanguageSwitcher.tsx`
- Create: `components/ui/MobileDrawer.tsx`
- Create: `lib/utils.ts` (if not exists)

**Navbar spec:**
- Sticky top, dark bg (#292524), subtle shadow
- Left: Logo text "PREMIERE LIGNE" in white with red accent underline
- Center: Nav links (Accueil, A Propos, Services, Demenagement, Transport, Tarifs, Contact) - use next-intl navigation Link
- Right: Language switcher dropdown + red CTA button "Demander un Devis"
- Mobile: hamburger icon opens vaul drawer from right with full nav + language switcher
- Active link has red bottom border

**Footer spec:**
- Dark bg (#292524) with thin red strip at top (4px)
- 4 columns: Logo+desc, Navigation links, Services list, Contact info
- Bottom bar: copyright + legal links
- Responsive: stacks to 2-col on tablet, 1-col on mobile

**LanguageSwitcher spec:**
- Dropdown showing current locale code (FR/EN/ES)
- Uses next-intl useRouter to switch locale
- Keeps current pathname, just changes locale segment

**Step 1: Create utils.ts**

Create `lib/utils.ts`:
```ts
import {clsx, type ClassValue} from 'clsx';
import {twMerge} from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Step 2: Create LanguageSwitcher component**

**Step 3: Create MobileDrawer component (using vaul)**

**Step 4: Create Navbar component**

**Step 5: Create Footer component**

**Step 6: Verify layout renders**

Run: `pnpm dev`, check navbar sticky + footer visible on all screen sizes.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Navbar, Footer, and LanguageSwitcher layout components"
```

---

## Task 4: Create Reusable UI Components

**Files:**
- Create: `components/ui/Hero.tsx`
- Create: `components/ui/ServiceCard.tsx`
- Create: `components/ui/PricingCard.tsx`
- Create: `components/ui/TestimonialCarousel.tsx`
- Create: `components/ui/StepProcess.tsx`
- Create: `components/ui/StatsCounter.tsx`
- Create: `components/ui/FAQAccordion.tsx`
- Create: `components/ui/PortfolioGrid.tsx`
- Create: `components/ui/CTABand.tsx`
- Create: `components/ui/SectionHeading.tsx`

**Component specs:**

- **Hero**: Full-width, dark bg, background image with `clip-path` diagonal, large heading, subtitle, 2 CTA buttons. Props: title, subtitle, ctaPrimary, ctaSecondary, imageSrc.

- **ServiceCard**: Icon + title + description, red left border (4px), hover lifts with shadow. Props: icon, title, description.

- **PricingCard**: Package card with title, price indicator, feature list with check icons, CTA button, optional badge (e.g. "Recommande"). Hover: slight scale + red border glow.

- **TestimonialCarousel**: Uses embla-carousel-react. Cards with avatar, name, role, star rating, quote text. Navigation dots.

- **StepProcess**: Horizontal or vertical numbered steps with icon + title + description. Line connecting steps. Uses framer-motion for stagger animation on scroll.

- **StatsCounter**: 4 stats in a row, numbers animate up on scroll (framer-motion useInView). Format: number + suffix (e.g. "15+", "2000+").

- **FAQAccordion**: Uses @radix-ui/react-accordion. Single expand mode. Red accent on open item. Smooth animation.

- **PortfolioGrid**: CSS Grid (3 cols desktop, 2 tablet, 1 mobile). Image cards with dark hover overlay showing title. Click could open lightbox (fancybox-style or native dialog).

- **CTABand**: Full-width red (#DC2626) background, white text, single CTA button (dark bg).

- **SectionHeading**: Centered heading with red underline accent. Props: title, subtitle.

**Step 1-10: Create each component**

**Step 11: Verify all components render without errors**

Run: `pnpm build`
Expected: No type errors, all components importable.

**Step 12: Commit**

```bash
git add -A
git commit -m "feat: add all reusable UI components"
```

---

## Task 5: Create Translation Files (FR/EN/ES)

**Files:**
- Create: `messages/fr.json`
- Create: `messages/en.json`
- Create: `messages/es.json`

**Structure (all 3 files follow same keys, different values):**
```json
{
  "Nav": {
    "home": "Accueil",
    "about": "A propos",
    "services": "Services",
    "moving": "Demenagement",
    "transport": "Transport",
    "pricing": "Tarifs",
    "contact": "Contact",
    "getQuote": "Demander un devis"
  },
  "Footer": { ... },
  "HomePage": {
    "hero": { "title": "...", "subtitle": "...", "cta1": "...", "cta2": "..." },
    "services": { ... },
    "whyUs": { ... },
    "portfolio": { ... },
    "testimonials": { ... },
    "cta": { ... },
    "faq": { ... }
  },
  "AboutPage": { ... },
  "ServicesPage": { ... },
  "MovingPage": { ... },
  "TransportPage": { ... },
  "PricingPage": { ... },
  "ContactPage": { ... },
  "Common": { ... }
}
```

**Step 1: Write FR JSON (complete, all content)**

**Step 2: Write EN JSON (translation of FR)**

**Step 3: Write ES JSON (translation of FR)**

**Step 4: Verify i18n switching works**

Run: `pnpm dev`, visit `/`, `/en`, `/es` - verify content changes.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: add FR/EN/ES translation files for all pages"
```

---

## Task 6: Build Homepage (Accueil)

**Files:**
- Modify: `app/[locale]/page.tsx`

**Sections to build:**
1. Hero with diagonal clip-path, "TRANSPORTS & DEMENAGEMENTS" title, 2 CTAs
2. Services strip - 4 ServiceCards (Demenagement Local, Transport International, Kit, Stockage)
3. Why us - 2-col with StatsCounter + image
4. Portfolio grid - 6 placeholder project images
5. Testimonials carousel
6. CTA band
7. FAQ accordion

**Step 1: Build page section by section using components from Task 4**

**Step 2: Verify at desktop/tablet/mobile**

Run: `pnpm dev`, check all 7 sections render and are responsive.

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: build complete homepage with all 7 sections"
```

---

## Task 7: Build About Page (A Propos)

**Files:**
- Create: `app/[locale]/a-propos/page.tsx` (localized pathnames handled by next-intl)

**Sections:**
1. Compact hero + breadcrumb
2. Company history timeline
3. Team grid (placeholder members)
4. Stats counter band

**Step 1: Build page**

**Step 2: Verify + Commit**

```bash
git commit -m "feat: build About page"
```

---

## Task 8: Build Services Page

**Files:**
- Create: `app/[locale]/services/page.tsx`

**Sections:**
1. Compact hero
2. Tab-based content (Demenagement / Transport / Stockage)
3. Each tab: description + step process + images

**Step 1: Build page with Radix Tabs**

**Step 2: Verify + Commit**

```bash
git commit -m "feat: build Services page with tabs"
```

---

## Task 9: Build Demenagement Page

**Files:**
- Create: `app/[locale]/demenagement/page.tsx`

**Sections:**
1. Full hero with moving image
2. 4-step process (Visite -> Emballage -> Transport -> Deballage)
3. Interactive pricing grid (4 PricingCards: Eco, Standard, Silver, Prestige)
4. Coverage zone section

**Step 1: Build page**

**Step 2: Verify pricing grid is interactive (hover, badges)**

**Step 3: Commit**

```bash
git commit -m "feat: build Demenagement page with pricing grid"
```

---

## Task 10: Build Transport Page

**Files:**
- Create: `app/[locale]/transport/page.tsx`

**Sections:**
1. Hero with fleet image
2. Transport types grid (Colis, Meubles, Palette, International)
3. Destinations section (France, Europe, Afrique)
4. 3-step process

**Step 1: Build page**

**Step 2: Verify + Commit**

```bash
git commit -m "feat: build Transport page"
```

---

## Task 11: Build Pricing Page (Tarifs)

**Files:**
- Create: `app/[locale]/tarifs/page.tsx`

**Sections:**
1. Compact hero
2. 4 PricingCards (full width, feature lists, CTAs)
3. Comparative table (check/cross per feature)
4. Pricing FAQ

**Step 1: Build page with comparative table**

**Step 2: Verify + Commit**

```bash
git commit -m "feat: build Pricing page with comparative table"
```

---

## Task 12: Build Contact Page

**Files:**
- Create: `app/[locale]/contact/page.tsx`
- Create: `components/ui/ContactForm.tsx`
- Create: `app/api/contact/route.ts`

**Sections:**
1. Compact hero
2. 2-col: Contact form (left) + Map + info (right)

**ContactForm spec:**
- Fields: nom, email, telephone, type de service (select), date souhaitee, adresse depart, adresse arrivee, volume estimatif (select: <20m3, 20-50m3, 50-100m3, >100m3), message
- Validation: zod schema, react-hook-form
- Submit: POST to /api/contact (logs to console for now, can add email later)
- Success/error states with sonner toast

**Step 1: Create zod schema + form component**

**Step 2: Create API route**

**Step 3: Build contact page layout**

**Step 4: Verify form validation works**

**Step 5: Commit**

```bash
git commit -m "feat: build Contact page with validated form"
```

---

## Task 13: Add Public Assets + Favicon + Meta

**Files:**
- Add: `public/images/` (placeholder images or unsplash URLs)
- Modify: `app/[locale]/layout.tsx` (metadata, favicon)
- Create: `app/[locale]/not-found.tsx`

**Step 1: Configure metadata with next-intl**

**Step 2: Add favicon and OG images**

**Step 3: Create custom 404 page**

**Step 4: Verify + Commit**

```bash
git commit -m "feat: add metadata, favicon, and 404 page"
```

---

## Task 14: Visual Review + Iteration

**Steps:**
1. Run `pnpm build` to verify production build
2. Run `pnpm dev` and visit localhost:3000
3. Screenshot at 3 breakpoints (1280px, 768px, 375px)
4. Score each page on: visual impact, responsiveness, consistency, accessibility
5. Fix issues found (max 3 iterations)
6. Final commit

---

## Dependencies Between Tasks

```
Task 1 (i18n setup) → Task 2 (theme) → Task 3 (layout) → Task 4 (components) → Task 5 (translations) → Tasks 6-12 (pages, parallelizable) → Task 13 (assets) → Task 14 (review)
```

Tasks 6-12 (all pages) can be built in parallel once Tasks 1-5 are complete.
