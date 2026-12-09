# Seri's Hub — Desserts and Cakes

Web showcase for **Seri's Hub**, a handcrafted dessert and cake house in Kottakkal, Kerala.

## Tech Stack
- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion**
- **Lucide React**
- **Oxlint**

## Project Structure
```text
public/
  images/               # High-clarity WebP product photos & Seri's Hub logo
src/
  components/
    Navbar.jsx          # Hero & sticky navigation + mobile drawer
    HeroSection.jsx     # Split hero with pop-out Espresso Tiramisu cutout
    OurCollection.jsx   # Menu browser (Cakes, Brownies, Tiramisu, Cookies, Coffee, Tea)
    AboutSection.jsx    # Brand story (2014–2026), choco-chip timeline & philosophy
    TestimonialsSection.jsx
    Footer.jsx          # Contact, store hours, social link & newsletter form
    Overlays.jsx        # SearchModal & ProductDetailModal (Esc-accessible)
    SocialIcons.jsx
  data/
    dessertsData.js     # Menu items (INR), categories & testimonials
  App.jsx
  index.css
  main.jsx
```

## Scripts
```bash
npm run dev       # Start local dev server
npm run lint      # Run oxlint
npm run build     # Build production bundle to dist/
npm run preview   # Preview production build locally
```
