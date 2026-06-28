# Contract Drafting & Freelancing — Course Landing Page

A conversion-focused marketing landing page for an expert-level contract drafting and legal freelancing course. Built as a fast, fully static site with a clean, editorial design.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org/) (Pages Router, Turbopack) |
| UI Library | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) + PostCSS + Autoprefixer |
| Language | JavaScript (JSX) |
| Font | Inter (Google Fonts) |

No TypeScript, no component library, no backend — the page renders as static HTML at build time.

## Getting Started

Requires Node.js 18.18+.

```bash
# install dependencies
npm install

# run the dev server (http://localhost:3000)
npm run dev

# create a production build
npm run build

# serve the production build
npm start
```

## Project Structure

```
contract-drafting-nextjs/
├── pages/
│   ├── _app.js          # global wrapper, imports global styles
│   ├── _document.js     # custom <html>/<head>, loads Inter font
│   └── index.js         # the landing page — composes all sections
├── components/
│   ├── Hero.js          # headline + offer "at a glance" card
│   ├── Stats.js         # top-line metrics strip
│   ├── Problems.js      # pain points
│   ├── Solutions.js     # how the course solves them
│   ├── Features.js      # what you'll learn (numbered grid)
│   ├── Curriculum.js    # 6-month module timeline
│   ├── Instructors.js   # faculty grid
│   ├── Guarantee.js     # money-back guarantee
│   ├── Testimonials.js  # ratings & track record
│   ├── FAQ.js           # accordion (only stateful component)
│   ├── CTA.js           # final call to action
│   └── Contact.js       # footer with contact details
├── styles/
│   └── globals.css      # Tailwind directives + helper classes
├── tailwind.config.js
└── postcss.config.js
```

The single page (`pages/index.js`) imports and stacks the section components. Every section is presentational except `FAQ.js`, which uses `useState` for its accordion.

## Styling Conventions

- Utility-first Tailwind classes, written inline.
- Two shared helpers defined in `styles/globals.css`:
  - `.container-custom` — `max-w-7xl mx-auto`
  - `.section-padding` — consistent vertical/horizontal section spacing
- Design system: a single blue accent, slate/neutral palette, alternating white / `slate-50` section backgrounds, and small uppercase "eyebrow" labels above each section heading.

## Deployment

### Vercel (recommended)

Zero-config for Next.js.

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

Or import the GitHub repo at [vercel.com](https://vercel.com) for automatic deploys on every push.

### Other hosts

Any Node host works: run `npm run build`, then `npm start` (serves on port 3000 behind a reverse proxy). Netlify is also supported via its Next.js runtime.

## Notes

- Placeholder figures (student counts, ratings, pricing, instructor credits) are carried from the reference course page — **verify them before publishing**.
- Enrollment buttons currently link to the original course page; update the `href`s in `Hero.js` and `CTA.js` to your real enrollment destination.
