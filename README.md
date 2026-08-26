# ReRate

Landing page untuk layanan top up game. Next.js 14 App Router, Tailwind v4, Motion, Phosphor Icons.

## Stack

- Next.js 14 (static export, App Router)
- Tailwind CSS v4
- Motion 11 (formerly Framer Motion)
- Phosphor Icons
- TypeScript

## Develop

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Build (static)

```sh
npm run build
```

Output goes to `out/`. Serve locally with:

```sh
npx http-server out -p 3000 -s
```

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub (mis. `rerate-site`).
2. Push kode:

   ```sh
   git remote add origin git@github.com:<user>/<repo>.git
   git push -u origin main
   ```

3. Di GitHub, buka **Settings → Pages**.
   - **Source**: `GitHub Actions`
4. Tunggu workflow `Deploy to GitHub Pages` selesai (cek tab **Actions**).
5. Site akan live di `https://<user>.github.io/<repo>/`.

Workflow otomatis melakukan build pada setiap push ke `main` dan deploy ke Pages.

### Custom domain (opsional)

Letakkan file `CNAME` di root project (isi domain kamu). Pages akan otomatis serve ke domain itu setelah DNS di-point ke GitHub.

## Design system

Token, palette, dan tipe terkunci di `src/app/globals.css`. Palette: cobalt accent + off-black surfaces. Tidak ada ungu AI, tidak ada beige premium. Em-dash sepenuhnya dilarang. Aturan lengkap ada di `.agents/skills/design-taste-frontend/SKILL.md`.

## Struktur

```
src/
  app/
    layout.tsx     root layout + metadata
    page.tsx       home page composition
    globals.css    design tokens + Tailwind v4 import
  components/
    Nav.tsx
    Hero.tsx
    HeroSimulator.tsx
    GamesSection.tsx
    GameMarks.tsx
    OrderSection.tsx
    HowSection.tsx
    PaySection.tsx
    Testimonials.tsx
    Faq.tsx
    CtaSection.tsx
    Footer.tsx
  lib/
    catalog.ts     game + payment + FAQ data
    format.ts      IDR formatters
public/
  favicon.svg
  .nojekyll       tells GitHub Pages not to run Jekyll on _next/
```

## Environment variables

- `NEXT_PUBLIC_BASE_PATH` - path prefix untuk deployment di sub-path. Default kosong (deploy di root domain). Workflow GitHub Actions otomatis set ke `/<repo-name>`.

## Catatan

- Foto avatar dan hero memakai `picsum.photos` (stock placeholder). Replace dengan foto brand original saat tersedia.
- `next/image` di-set `unoptimized: true` supaya compatible dengan static hosting.
