# Santhosh Reddy — Portfolio

A responsive, single-page professional portfolio for Santhosh Reddy, Senior Software Engineer at Tata Elxsi. Built with React and Vite; no backend, paid APIs, or runtime services are required.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

From the project directory:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```powershell
npm run build
npm run preview
```

The optimized static site is generated in `dist/`. The preview command serves that production build locally.

## Deploy

Deploy the contents of `dist/` to any static hosting provider, such as GitHub Pages, Netlify, Vercel, or Cloudflare Pages. Use `npm run build` as the build command and `dist` as the output directory. No environment variables or server-side configuration are needed.

For GitHub Pages, configure the site to deploy the `dist` output using a static-site workflow or equivalent hosting integration. If deploying beneath a repository subpath, set Vite's `base` option in `vite.config.js` to that repository path before building.

## Portfolio features

- Responsive layout, mobile navigation, keyboard dismissal, and accessible skip navigation.
- Reduced-motion support and viewport-triggered section reveals.
- Work history, selected contributions, recognition, skills, upcoming assignment, and education.
- Professional experience updates using the India calendar date. Its calculation is anchored to the supplied total of 4 years, 11 months, and 16 days on December 7, 2026; the derived anchor is not an asserted employment start date. An open page refreshes the count within one minute of midnight.
- Contact links use the email, phone, LinkedIn, and GitHub details included in the provided resume.
- The original portrait is stored in `public/santhosh-reddy.png`; the introduction uses the background-free `public/santhosh-reddy-transparent.png`.
- The original resume PDF is served from `public/santhosh-reddy-resume.pdf` and downloaded directly by the resume link.

## Project structure

```text
public/
  favicon.svg
  santhosh-reddy.png
  santhosh-reddy-transparent.png
  santhosh-reddy-resume.pdf
src/
  components/
    Icon.jsx
    Navbar.jsx
    Reveal.jsx
    SectionHeading.jsx
  data/
    experience.js
    experience.test.js
    portfolio.js
  App.jsx
  main.jsx
  styles.css
index.html
package.json
vite.config.js
```
