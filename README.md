# ARTISAN GLAM

**Luxury At-Home Henna & Bridal Makeover Services in Kerala, India**

A responsive, editorial landing page for **ARTISAN GLAM**, a 100% mobile bridal henna artistry and occasion makeover service operating across all 14 districts of Kerala. The site showcases services, portfolio gallery, at-home experience, testimonials, service coverage, and a WhatsApp-integrated booking flow.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Cormorant Garamond & Plus Jakarta Sans (Google Fonts)

## Project Structure

```text
.
├── index.html                        # Entry HTML, SEO/Open Graph metadata, fonts
├── public/
│   └── images/                       # Static photography assets
├── src/
│   ├── App.tsx                       # Root layout and section orchestration
│   ├── main.tsx                      # React DOM entry point
│   ├── index.css                     # Global styles and Tailwind import
│   ├── config/
│   │   └── studio.ts                 # Central brand, contact, service area & WhatsApp config
│   ├── data/
│   │   ├── gallery.ts                # Portfolio gallery items
│   │   ├── services.ts               # Henna and makeover service definitions
│   │   └── testimonials.ts           # Client testimonials
│   └── components/
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── AtHomeExperienceSection.tsx
│       ├── ServicesSection.tsx
│       ├── GallerySection.tsx
│       ├── BrandStatementSection.tsx
│       ├── TestimonialsSection.tsx
│       ├── ServiceAreasSection.tsx
│       ├── BookingSection.tsx
│       ├── ContactSection.tsx
│       ├── Footer.tsx
│       └── motion/                   # Reusable Framer Motion helpers
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Development

Start the local Vite dev server:

```bash
npm run dev
```

### Production Build

Type-check with TypeScript and build the production bundle into `dist/`:

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Admin Page (`/#admin`)

A built-in gallery admin page is available at `/#admin` to **add, edit, reorder, and remove** gallery images (via image URL or device upload), export `gallery.json`, or reset back to defaults.

### Environment Variable Setup

1. Copy `.env.example` to `.env` (already ignored by `.gitignore`):
   ```bash
   cp .env.example .env
   ```
2. Set your password in `.env`:
   ```env
   VITE_ADMIN_PASSWORD=your-strong-password
   ```
3. On **Vercel**, add `VITE_ADMIN_PASSWORD` under **Project Settings → Environment Variables** before deploying.

> **Security Note:** Because this is a static Vite frontend, any `VITE_*` variable is bundled into the client build and acts as a lightweight UI gate — not true backend authentication. Also, gallery edits are saved in the browser's `localStorage`; use **Export JSON** to save changes permanently in `src/data/gallery.ts`.

## Configuration

All central brand details, navigation links, service areas, contact info, and WhatsApp booking settings live in [`src/config/studio.ts`](src/config/studio.ts).

To connect your WhatsApp Business number for direct booking links, update `STUDIO_CONFIG.whatsapp.phoneNumber` with an international number (for example, `'+91 98XXXXXXXX'`). Leaving it empty still opens WhatsApp with the pre-filled enquiry message so the client can select the recipient.

## Contact

- **Email:** artisanglamofmahadiya@gmail.com
- **Instagram:** [@artisan._glam](https://www.instagram.com/artisan._glam/)
- **Service Area:** All 14 districts of Kerala, India (mobile, at-home service)
