# Tharika Nayaki — Personal Portfolio (React + Vite)

A responsive, dark-themed personal portfolio built with **React.js**, **Vite**, **Framer Motion**, and **Lucide React**.

## Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Achievements.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── SectionHeader.jsx
│   └── Skills.jsx
├── data/
│   └── portfolioData.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
npm run preview
```

## Customizing Placeholders

Edit `src/data/portfolioData.js` to replace:
- `PROFILE.socials` (`email`, `linkedin`, `github`)
- `ACHIEVEMENTS_PLACEHOLDERS` (certifications, hackathons, symposiums, and paper presentations)
- `PROJECTS` repository links (`repoPlaceholder` / add live URLs)
