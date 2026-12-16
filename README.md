# itzsandippal.com

<p>
  <a href="https://itzsandippal.com"><img src="https://img.shields.io/badge/Live-itzsandippal.com-2FA084?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live site" /></a>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind" />
</p>

<a href="https://itzsandippal.com"><img src="docs/screenshot.png" alt="itzsandippal.com home page" width="100%" /></a>

Portfolio of Sandip Pal. React + Vite + Tailwind + shadcn/ui, scroll motion with GSAP + Lenis.

- Run locally: `npm install`, then `npm run dev` and open http://localhost:5173/
- Deploy: push to `main`. GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages.
- Contact form key: paste your Web3Forms access key into `WEB3FORMS_KEY` in `src/lib/site.ts`.
- Old pages (`/projects/*`, `/newsboard`, `/guides`), `CNAME`, `robots.txt` and `sitemap.xml` live in `public/` and are copied as-is.
- The previous static site is kept in the `old-site` branch.
