# PREETHI. — Personal Portfolio Website

Personal portfolio frontend for **Preethi R**, B.Tech Artificial Intelligence and Data Science student at V.S.B. Engineering College, Karur. Built with React, Vite, Tailwind CSS, and Lucide React in a pastel blue (`#F3F7FC`, `#DCEBFA`, `#EAF2FB`) and dark navy (`#142D4E`) editorial theme.

Repository: [https://github.com/preethi1918/Portfolio-](https://github.com/preethi1918/Portfolio-)

## Project Structure

```text
├── public/
│   ├── images/
│   │   └── preethi-portrait.jpg
│   ├── favicon.svg
│   └── preethi-resume.pdf
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── certificates/
│   │       └── projects/
│   ├── components/
│   │   ├── layout/Container.jsx
│   │   ├── ui/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Experience.jsx
│   │   ├── Achievements.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/portfolioData.js
│   ├── utils/contactValidation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Deployment

```bash
npm run build
```

Deploy directly to Vercel using [vercel.json](./vercel.json) (`npm run build` -> `dist`).
