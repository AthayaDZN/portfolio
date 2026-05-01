# AthayaDesigned Portfolio

A modern portfolio website for AthayaDesigned, a freelance graphic designer specializing in sports logo design, typography, and mascot logos.

## Overview

Built with [SvelteKit](https://kit.svelte.dev/), this portfolio showcases creative work through an immersive, full-screen hero slideshow, service offerings, selected works, client testimonials, and design resources.

## Features

- **Hero Slideshow** - Full-screen auto-rotating slideshow with 5 images and smooth crossfade transitions
- **Glass Header** - Transparent glass effect with backdrop blur that hides on scroll after passing the hero section
- **Services Section** - Four core service offerings: Brand Identity, Logo Design, Type Design, and Illustration/Iconography
- **Selected Works** - Six portfolio pieces displayed in a full-width two-column grid with grayscale images revealing color and project names on hover
- **Case Study Pages** - Dynamic routes for individual project case studies at `/work/[slug]`
- **Testimonials** - Client testimonial carousel with rounded square navigation dots and arrow controls
- **Design Resources** - Curated collection of fonts and design assets
- **Ready to Team Up** - Call-to-action section with video background and social media links (opens in new tabs)
- **Footer** - Copyright notice with dynamic year

## Tech Stack

- **Framework**: SvelteKit 2.x
- **Language**: TypeScript
- **Styling**: CSS with custom properties
- **Fonts**: Barlow Condensed (display), Inter (body)
- **Images**: Placeholder images via [Picsum](https://picsum.photos/) (replace with your own)

## Project Structure

```
src/
├── routes/
│   ├── +page.svelte              # Main landing page
│   ├── +layout.svelte            # Root layout with Header
│   └── work/[slug]/
│       ├── +page.svelte          # Individual case study template
│       └── +page.ts              # Route loader
└── lib/
    ├── components/
    │   ├── Header.svelte          # Fixed glass header
    │   ├── HeroSlideshow.svelte   # Full-screen image slideshow
    │   ├── Services.svelte        # Service offerings display
    │   ├── SelectedWorks.svelte    # Portfolio grid
    │   ├── Testimonials.svelte    # Client testimonial carousel
    │   ├── Resources.svelte        # Design resources section
    │   ├── ReadyToTeamUp.svelte    # CTA with video background
    │   └── Footer.svelte          # Copyright footer
    ├── data/
    │   └── works.ts               # Portfolio data, testimonials, resources
    └── styles/
        └── global.css             # CSS variables and base styles
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or bun

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the site.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Portfolio Data

Edit `src/lib/data/works.ts` to add your own:

- Portfolio project entries with images, descriptions, and case study content
- Client testimonials with names, roles, companies, and quotes
- Design resources (fonts and assets)

### Hero Slideshow Images

Update the `slides` array in `src/lib/components/HeroSlideshow.svelte` to replace placeholder images with your own.

### Social Media Links

Update social media URLs in:

- `src/lib/components/Services.svelte` - Service section contact links
- `src/lib/components/ReadyToTeamUp.svelte` - Social icon links (all open in new tabs)

### Colors & Typography

Modify CSS variables in `src/lib/styles/global.css`:

```css
:root {
  --color-bg: #ffffff;
  --color-bg-secondary: #f8f9fa;
  --color-text: #1a1a1a;
  --color-text-secondary: #666666;
  --color-accent: #2563eb;
  --color-border: #e5e7eb;
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

## Navigation

The header navigation links scroll to sections on the page:

- **Home** - `#home` (Hero slideshow)
- **About** - `#about` (Services section)
- **Contact** - `#contact` (Ready to Team Up section)
- **Resources** - `#resources` (Design resources section)

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## License

All rights reserved. AthayaDesigned 2026.
