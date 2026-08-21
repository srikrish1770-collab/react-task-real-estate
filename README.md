# Meneto — Real Estate Landing Page (Pixel-Perfect Build)

Production-ready React + Vite + Tailwind CSS v4 + Framer Motion implementation
of the uploaded Figma design, using only the uploaded image assets.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
src/
 ├── assets/images/   # all uploaded Figma assets (hero, cities, properties, agents, testimonials)
 ├── components/       # reusable UI: Navbar, Footer, cards, SearchFilterBar, SectionHeading
 ├── sections/          # page sections: Hero, About, Showcase, Cities, Properties, Agents, Testimonials, CTABanner
 ├── pages/               # Home.jsx composes all sections in exact Figma order
 ├── data/                 # content data (cities, properties, agents, testimonials)
 ├── routes/               # reserved for future routes
 ├── hooks/                # reserved for future hooks
 ├── App.jsx
 └── main.jsx
```

## Known deviations (forced by missing assets — see chat notes)

- **Logo**: no MENETO logo file was uploaded — rendered as styled text matching the serif/letterspacing look in the screenshot.
- **Icons**: no icon assets were uploaded — using `lucide-react` (vector icon library) as the closest visual match for menu, location, price, property-type, bed/bath/area, share/heart/plus, star, arrows, play, phone/email icons.
- **Fonts**: no font files were uploaded — using closest Google Fonts match: Playfair Display (serif headings), Poppins (body), Petit Formal Script (script accents).
- **City images**: Delhi/Auckland/Melbourne labels are paired with the uploaded stock photos in upload order, as originally supplied (visual content doesn't literally depict those cities, consistent with the source Figma mockup).
- **Property/Agent/Testimonial pairing**: images bound to names/titles in the order they were uploaded, as confirmed.
