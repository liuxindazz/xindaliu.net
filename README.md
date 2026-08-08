# Xinda Liu — Academic Homepage

An Astro static academic website. The sidebar profile and the three main sections — **About**, **Publications**, and **Teaching** — are driven entirely by the YAML data files in `src/data/`. All site content is in English.

## Local development

Requires Node.js 20.11+ (Node.js 22 recommended).

```bash
npm install
npm run dev
```

Open the local address shown in the terminal. The dev server reloads on file changes.

## Check and build

```bash
npm run check
npm run build
npm run preview
```

Build output is in `dist/` and needs no server runtime.

## Editing content

Everything you maintain day to day lives in `src/data/`:

| File | Content |
| --- | --- |
| `site.yml` | Site title, SEO, navigation, footer, and production domain |
| `profile.yml` | Name, role, organization, photo, interests, and academic links |
| `content.yml` | About / biography copy |
| `publications.yml` | Papers, authors, links, tags, and BibTeX |
| `teaching.yml` | Teaching content |
| `service.yml` | Academic service |

To replace the photo: put an image in `public/images/profile/` (4:5 WebP or JPEG recommended), then set `photo` in `src/data/profile.yml` (e.g. `/images/profile/xinda-liu.webp`) and `photo_alt`.

Replace `public/cv/Xinda_Liu_CV.pdf` using the same filename whenever the CV is updated — the navigation link does not change.

## Routes

- `/` — About (home), with a Selected Publications preview and Teaching preview
- `/publications` — full publication list with year / area / keyword filtering, BibTeX expand and copy
- `/teaching` — Teaching and Academic Service
- `/cv/Xinda_Liu_CV.pdf` — CV PDF

The site has no People, Members, or Students pages.

## SEO and production URL

The production URL is `https://xindaliu.net`. If you have a social share image, place it in `public/` and set `og_image` (e.g. `/og.webp`).

## Deployment

Pushes to `main` are built and deployed to GitHub Pages by `.github/workflows/deploy.yml`.
