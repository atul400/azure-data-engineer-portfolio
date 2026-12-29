# Atul Suryavanshi — Azure Data Engineer Portfolio

A modern, responsive, dark-themed portfolio website for **Atul Suryavanshi**, an Azure Data Engineer with 4+ years of experience building scalable cloud data platforms across banking and insurance domains.

## Overview

Designed with a sleek dark aesthetic inspired by Microsoft Azure, Vercel, Linear, and Stripe, this portfolio presents Atul's engineering experience, production case studies, interactive React Flow architecture diagrams, workflow methodology, credentials, and international career focus in Europe.

## Technologies Used

- **React 19** + **Vite 8** (JavaScript ES6+)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (lightweight scroll reveals, layout transitions, and reduced-motion support)
- **React Flow (`@xyflow/react`)** (interactive Azure architecture diagrams with custom nodes, animated edges, pan/zoom/fit/reset, and component inspector)
- **Lucide React** & **React Icons**

## Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Lint source files
npm run lint
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
# Build optimized production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Updating Your Resume PDF

The Download Resume and View Resume buttons check for and serve:

```text
public/resume.pdf
```

Replace `public/resume.pdf` with your latest CV file (keeping the filename `resume.pdf`). If the file is missing, the UI gracefully displays a helpful alert instead of throwing a broken link error.

## Updating Personal Info, GitHub & LinkedIn URLs

All personal information, contact details, social links, career summary, experience, education, and European target countries are centralized in:

```text
src/data/profile.js
```

To configure your GitHub URL once ready, set the `github` field:

```js
export const profile = {
  // ...
  linkedin: 'https://linkedin.com/in/atulsuryavanshi',
  github: 'https://github.com/your-actual-username',
}
```

When `github` is empty, clicking the GitHub link safely informs visitors that the link is currently a placeholder.

## Contact Form Configuration

By default, the contact form validates all required fields and email formatting, then uses a clean `mailto:` fallback addressed to `atul20498@gmail.com`.

To enable direct server-side form submission (for example via Formspree, Web3Forms, or your own API), create a `.env` file based on `.env.example`:

```bash
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

Rebuild and deploy after adding the environment variable (or configure `VITE_CONTACT_ENDPOINT` inside your Vercel/Netlify project settings).

## Deployment

### Deploy to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Build command: `npm run build` | Output directory: `dist` (also configured in `vercel.json`).
4. Optionally add `VITE_CONTACT_ENDPOINT` under **Settings → Environment Variables**.
5. Click **Deploy**.

### Deploy to Netlify

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the site in [Netlify](https://app.netlify.com).
3. Build command: `npm run build` | Publish directory: `dist` (also configured in `netlify.toml`).
4. Optionally add `VITE_CONTACT_ENDPOINT` under **Site configuration → Environment variables**.
5. Click **Deploy**.

## Project Structure

```text
azure-data-engineer-portfolio/
├── public/
│   ├── favicon.svg
│   ├── resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Architecture.jsx
│   │   ├── ArchitectureNode.jsx
│   │   ├── Workflow.jsx
│   │   ├── Certifications.jsx
│   │   ├── Education.jsx
│   │   ├── Achievements.jsx
│   │   ├── EuropeOpportunities.jsx
│   │   ├── Resume.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── architecture.js
│   │   ├── certifications.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   │   └── useActiveSection.js
│   ├── utils/
│   │   └── resume.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── netlify.toml
├── package.json
├── vercel.json
└── vite.config.js
```
