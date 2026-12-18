// =====================================================================
//  Eleventy configuration
//  Eleventy turns the files in /src into a plain HTML website in /_site.
//  You rarely need to touch this file.
// =====================================================================

import { readFileSync } from "node:fs";

// Settings from src/_data/site.json (used for the case-studies on/off switch below)
const site = JSON.parse(readFileSync("./src/_data/site.json", "utf8"));

export default function (eleventyConfig) {
  // --- Case studies on/off -----------------------------------------
  // "showCaseStudies": false in site.json hides every case study page,
  // the menu link and the home-page section. Set it to true to bring them back.
  if (!site.showCaseStudies) {
    eleventyConfig.ignores.add("src/case-studies/**");
  }

  // --- Copy these folders to the website as they are (no processing) ---
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "src/assets/img/favicon.svg": "favicon.svg" });

  // --- Drafts --------------------------------------------------------
  // Put `draft: true` at the top of a case study and it shows up while
  // you preview (npm start) but is left out of the real website.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // --- Case studies collection, newest first ------------------------
  // The `order` field (optional) lets you pin a case study higher up.
  eleventyConfig.addCollection("caseStudies", (api) =>
    api
      .getFilteredByGlob("src/case-studies/*.md")
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || b.date - a.date)
  );

  // --- Small helpers used in the templates ---------------------------
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);
  eleventyConfig.addFilter("year", (date) => new Date(date).getFullYear());
  eleventyConfig.addFilter("limit", (arr, n) => arr.slice(0, n));
  eleventyConfig.addFilter("pad", (n) => String(n).padStart(2, "0"));

  // --- Preview build (npm run build:preview) ------------------------
  // Rewrites links like "/assets/..." into "../assets/..." so you can open
  // the HTML files straight from your disk by double-clicking them.
  // The real website build does not do this.
  if (process.env.PREVIEW) {
    eleventyConfig.addTransform("relative-links", function (content) {
      if (!this.page.outputPath || !this.page.outputPath.endsWith(".html")) return content;
      const depth = this.page.url.split("/").length - 2;
      const prefix = depth > 0 ? "../".repeat(depth) : "./";
      return content.replace(/(href|src)="\/(?!\/)([^"#]*)(#[^"]*)?"/g, (m, attr, path, hash = "") => {
        if (path === "" || path.endsWith("/")) path += "index.html";
        return `${attr}="${prefix}${path}${hash}"`;
      });
    });
  }

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
