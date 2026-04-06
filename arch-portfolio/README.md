# ARIA — Architecture Portfolio

A modern, responsive architecture student portfolio built with React.

## Tech Stack

- **React 18** — UI framework
- **React Router v6** — client-side routing
- **Framer Motion** — animations (installed, available for extension)
- **Pure CSS** — custom design system, no UI library
- **Google Fonts** — Cormorant Garamond, DM Mono, Bebas Neue

## Folder Structure

```
arch-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── placeholders.js      ← SVG image generators
│   ├── components/
│   │   ├── Cursor.jsx               ← Custom animated cursor
│   │   ├── Cursor.css
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── data/
│   │   └── portfolio.js             ← All project data & content
│   ├── pages/
│   │   ├── Home.jsx                 ← Work / Projects grid
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── ProjectDetail.jsx        ← Individual project page
│   │   └── ProjectDetail.css
│   ├── styles/
│   │   └── global.css               ← Design tokens & global styles
│   ├── App.js
│   └── index.js
└── package.json
```

## Getting Started

### 1. Install dependencies
```bash
cd arch-portfolio
npm install
```

### 2. Start development server
```bash
npm start
```

Opens at **http://localhost:3000**

## Customising Your Portfolio

### Update personal information
Edit `src/data/portfolio.js`:
- Change `about.name`, `about.university`, `about.bio`, etc.
- Add/edit projects in the `projects` array

### Add real project images
Replace the SVG placeholders with real photos:
1. Add your images to `src/assets/images/`
2. In each project object in `portfolio.js`, add an `image` field
3. Update the `<img src>` in `Home.jsx` and `ProjectDetail.jsx`

### Change the colour scheme
Edit the CSS variables at the top of `src/styles/global.css`:
- `--gold` — primary accent colour
- `--bg` — background colour
- `--text-primary` — main text colour

### Add a contact form backend
In `Contact.jsx`, update `handleSubmit` to POST to:
- [Formspree](https://formspree.io) — free, no backend needed
- [EmailJS](https://www.emailjs.com) — sends directly from browser

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero + project grid with filter |
| About | `/about` | Bio, skills, education timeline |
| Contact | `/contact` | Contact form + info |
| Project | `/project/:id` | Individual project detail |

## Design System

- **Display font:** Bebas Neue (headings, numbers)
- **Serif font:** Cormorant Garamond (body, titles)
- **Mono font:** DM Mono (labels, captions)
- **Palette:** Dark warm base (#0c0b09) + gold accent (#c8a96e)
- **Custom cursor** with hover interaction
- **Scroll-triggered animations** using IntersectionObserver
- **Noise texture overlay** for depth
