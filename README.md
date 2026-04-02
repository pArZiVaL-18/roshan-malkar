# Roshan Malkar Portfolio (React + MUI)

This project is a full migration of the original static portfolio into a scalable React application using Vite and Material UI.

## Tech Stack

- React (Vite)
- MUI (Material UI)
- Emotion (MUI styling engine)

## Features

- Component-based architecture
- MUI-driven styling (no legacy stylesheet dependency)
- Dark and light mode toggle with persisted preference
- Responsive layout with MUI breakpoints
- Typewriter hero animation using React hooks
- Quote fetching with graceful fallback
- Animated reveal effects for timeline, projects, and skills

## Project Structure

```text
Roshan-Malkar/
├── public/
│   ├── icon.jpg
│   ├── leetcode.png
│   ├── profile1.jpg
│   ├── project1.png
│   ├── project4.png
│   ├── project5.png
│   ├── todo.png
│   └── zoom.png
├── src/
│   ├── components/
│   │   ├── BackgroundEffects.jsx
│   │   ├── ContactSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── FooterSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── QuoteSection.jsx
│   │   ├── RevealOnScroll.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── SkillsSection.jsx
│   │   └── SocialRail.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   ├── useScrollSpy.js
│   │   └── useTypewriter.js
│   ├── pages/
│   │   └── HomePage.jsx
│   ├── theme/
│   │   └── appTheme.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build locally:

```bash
npm run preview
```
