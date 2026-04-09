# Muthubala – Portfolio Website

A clean, production-grade portfolio built with **React 18 + Vite**.

## Tech Stack

- React 18
- Vite 5
- CSS Modules (component-scoped stylesheets)
- Google Fonts: Syne + DM Sans

## Getting Started

### Prerequisites
- Node.js 18+ installed

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / Navbar.css
│   ├── Hero.jsx / Hero.css
│   ├── Experience.jsx / Experience.css
│   ├── Projects.jsx / Projects.css
│   ├── Skills.jsx / Skills.css
│   ├── Contact.jsx / Contact.css
│   └── Footer.jsx / Footer.css
├── hooks/
│   └── useScrollReveal.js
├── styles/
│   └── global.css
├── data.js          ← All resume data lives here
├── App.jsx
└── main.jsx
```

## Customization

All personal data (name, experience, projects, skills, contact) is centralized in `src/data.js`.  
Update that file to personalize the portfolio.

## Sections

1. **Hero** – Name, tagline, stats, tech stack
2. **Experience** – Work history with bullet points
3. **Projects** – 3 featured projects
4. **Skills** – Animated skill bars + tools grid
5. **Contact** – Email, phone, LinkedIn, location
