# Q SOLUTIONS website

Static website for qsolutions.hr, built with [Eleventy](https://www.11ty.dev/).
You write plain HTML, CSS and Markdown; Eleventy glues it into a finished site in `_site/`.
No database, no server, nothing to pay for.

## Just want to look at it?

Open **`preview/index.html`** in your browser (double-click). That folder is a
ready-made copy of the site that works straight from your disk.

## Where things live

| What you want to change          | File                                        |
|----------------------------------|---------------------------------------------|
| Colours, fonts, spacing          | `src/assets/css/style.css` (section 1, SETTINGS) |
| Home page text and sections      | `src/index.njk`                             |
| About page (+ publications)      | `src/about.md` (plain Markdown)             |
| How we work steps                | `src/_data/process.json`                    |
| Free-call box / its email text   | `src/_includes/call-cta.njk` + `callSubject`/`callBody` in `site.json` |
| Email, tagline, LinkedIn, Upwork | `src/_data/site.json`                       |
| Services list                    | `src/_data/serviceList.json`                |
| Industries pills                 | `src/_data/industries.json`                 |
| Client logos                     | `src/_data/clients.json` + `src/assets/img/clients/` |
| "Experience from" logos (ex-employers) | `src/_data/experience.json`            |
| Testimonials                     | `src/_data/testimonials.json`               |
| Header / footer (every page)     | `src/_includes/base.njk`                    |
| How a case study page looks      | `src/_includes/case-study.njk`              |
| Case studies themselves          | `src/case-studies/*.md`                     |

`.njk` files are normal HTML with a few `{{ curly }}` / `{% curly %}` bits that
fill in data. Everything that says `PLACEHOLDER` is waiting for your text.

## Adding a case study

Case studies are switched **off** for now. To turn them on, set `"showCaseStudies": true`
in `src/_data/site.json`. That brings back the pages, the menu link and the home-page section.

1. Copy `CASE-STUDY-TEMPLATE.md` into `src/case-studies/` and rename it
   (e.g. `robot-gripper.md` → qsolutions.hr/case-studies/robot-gripper/).
2. Fill in the fields at the top, write the text below in Markdown.
3. Put pictures in `src/assets/img/case-studies/`.
4. `draft: true` keeps it off the real site until you remove that line.

It appears automatically on the case-studies page, and the 3 newest appear on the home page.

## Previewing while you edit (needs Node.js)

Install [Node.js](https://nodejs.org) (LTS) once, then in this folder:

```
npm install        # once
npm start          # live preview at http://localhost:8080, reloads on save
npm run build      # makes the real site in _site/
npm run build:preview   # refreshes the double-clickable preview/ folder
```

## Publishing (free)

The site is hosted on **GitHub Pages**, with the qsolutions.hr domain managed in Cloudflare.
`.github/workflows/deploy.yml` builds the site and publishes it every time something
is pushed to the `main` branch. You can watch each run in the repo's **Actions** tab.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source**
and pick **GitHub Actions**.

`node_modules/`, `_site/` and `preview/` are not committed (see `.gitignore`).

## Getting found on Google

Already built in: page titles and descriptions, `sitemap.xml`, `robots.txt`,
link previews for LinkedIn, and business info for Google on the home page.
Each case study's `summary` doubles as its Google description; other pages
use the `description` line at the top of the file.

Once the site is live:
1. Go to [Google Search Console](https://search.google.com/search-console), add `qsolutions.hr`
   as a *Domain* property and verify it with the DNS record it gives you (add it in Cloudflare DNS).
2. Under *Sitemaps*, submit `https://qsolutions.hr/sitemap.xml`.
3. Optional: do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (it can import from Google).

## Credits

Fonts: Syne, IBM Plex Sans, IBM Plex Mono (SIL Open Font License), self-hosted.
