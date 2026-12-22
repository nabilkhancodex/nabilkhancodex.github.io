# Portfolio

Personal portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and react-icons.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Make it yours

All content lives in **`src/data/portfolio.js`**: name, bio, skills, experience, projects,
achievements, education and contact details. Search for `TODO` to find what to replace.

- **Photo:** put it in `public/` (e.g. `public/profile.jpg`) and set `photo: "profile.jpg"`.
  With no photo, the hero shows your initials.
- **Resume:** put your PDF at `public/Nabil_khan_resume.pdf` (the filename is set by `resume` in `src/data/portfolio.js`).
- **Project screenshots:** put them in `public/projects/` and set `image: "projects/your-image.png"`.
- **Phone:** leave `phone: ""` to hide it.

## Colors

There are 9 color themes: `royal` (default), `aurora`, `emerald`, `ember`, `violet`, `neon`, `sunset`,
`cyber` and `paper` (light).

- **Preview them:** run `npm run dev` and click the palette button in the bottom-left corner.
  That button only appears in dev mode, never on the published site.
- **Keep one:** set `data-theme="..."` on the `<html>` tag in `index.html`, and update the
  colors in `public/favicon.svg` to match.
- **Tweak or add a theme:** edit the variables in `src/index.css`.

## Deploy

The site is live at **https://nabilkhancodex.github.io** and deploys itself: every push to
`main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub
Pages in about a minute. To update the site:

```bash
git add .
git commit -m "Describe the change"
git push
```

Progress shows in the repo's **Actions** tab. To check a production build locally first, run
`npm run build` then `npm run preview`.
