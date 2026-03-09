# LinkUp Portfolio Website

A modern, production-grade portfolio website for **LinkUp** — a software company delivering web and mobile solutions.

## ✨ Features

- **Custom cursor** with lerp-interpolated trailing ring
- **Animated hero** with rotating word cycler, floating cards, scroll cue, and mesh orbs
- **Scroll-triggered animations** using `IntersectionObserver` on every section
- **Animated statistics** that count up on scroll
- **Tech marquee ticker** with infinite scroll
- **Services grid** — 6 cards with hover accent glow per service
- **Projects list** — 6 real-world project entries with metrics and hover states
- **About section** — company story, tech stack tags, team grid, and value badges
- **Process section** — 4-step grid with expanding accent lines on hover
- **Testimonials carousel** with dot navigation
- **Contact form** — with validation, budget selector, project type dropdown, and success state
- **Footer** — full 4-column layout with social links and live availability badge
- **Mobile responsive** — all sections adapt to mobile
- **CSS Modules** — scoped styles with no conflicts
- **CSS variables** — consistent design tokens throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

\`\`\`bash
npm run build
npm run preview
\`\`\`

## 🗂️ Project Structure

\`\`\`
src/
├── components/
│   ├── Cursor.jsx / .module.css      # Custom cursor
│   ├── Navbar.jsx / .module.css      # Sticky nav with mobile menu
│   ├── Hero.jsx / .module.css        # Hero with word cycler
│   ├── Stats.jsx / .module.css       # Animated counters
│   ├── Marquee.jsx / .module.css     # Infinite tech ticker
│   ├── Services.jsx / .module.css    # Services grid
│   ├── Work.jsx / .module.css        # Projects list
│   ├── About.jsx / .module.css       # About + team
│   ├── Process.jsx / .module.css     # 4-step process
│   ├── Testimonials.jsx / .module.css # Testimonials carousel
│   ├── Contact.jsx / .module.css     # Contact form
│   └── Footer.jsx / .module.css      # Footer
├── App.jsx                           # Root component
├── data.js                           # All site content
├── hooks.js                          # Custom hooks (useInView, useCounter, useScrollY)
├── index.css                         # Global styles & CSS variables
└── main.jsx                          # Entry point
\`\`\`

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary accent | `#00FF87` |
| Background | `#04040C` |
| Display font | Syne (900 weight) |
| Body font | DM Sans |
| Border radius | 8 / 16 / 24px |

## 📦 Dependencies

- **React 18** — UI framework
- **Vite 5** — Build tool
- **CSS Modules** — Scoped styling (no extra CSS libraries needed)

## 🌐 Deploy

Works with Vercel, Netlify, Cloudflare Pages, or any static host:

\`\`\`bash
npm run build
# Deploy the ./dist folder
\`\`\`
# linkup-portfolio
