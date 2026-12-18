# Before launch

All the text is filled in. There's no PLACEHOLDER left on the live pages.

## Last checks

1. Read through the home page and the About page once more:
   - Home page text: `src/index.njk`
   - Services: `src/_data/serviceList.json`
   - How we work: `src/_data/process.json`
   - About page: `src/about.md`
   - Testimonials: `src/_data/testimonials.json`
2. Click "Request a free call" and check that the email it opens reads the way you want.
   You can change the wording in `src/_data/site.json` (`callSubject`, `callBody`).

## Later

- **Case studies** are switched off. To bring them back, set `"showCaseStudies": true` in
  `src/_data/site.json`, then fill in the example files in `src/case-studies/`
  (or delete them and start from `CASE-STUDY-TEMPLATE.md`).
