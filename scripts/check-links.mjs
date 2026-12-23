#!/usr/bin/env node
// Postbuild gate: every internal link in the built HTML must reach a page or file in this build.
// Reads out/ (static export) or .next/ (OpenNext). Edit only in shared/templates/site-foundation, then run sync-release-check.mjs.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SKIP = /^\/(api|cdn-cgi|_next)\//;
const json = (path) => (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {});

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && e.name.endsWith(".html"))
    .map((e) => join(e.parentPath, e.name));

const hasPage = (dir, path) =>
  (path === "/" ? ["index.html"] : [`${path}.html`, join(path, "index.html")]).some((f) => existsSync(join(dir, f)));

function staticExport() {
  return { dir: "out", resolves: (path) => existsSync(join("out", path)) || hasPage("out", path) };
}

function serverBuild() {
  const dir = ".next/server/app";
  const { staticRoutes = [], dynamicRoutes = [], redirects = [] } = json(".next/routes-manifest.json");
  const prerendered = json(".next/prerender-manifest.json").routes ?? {};
  // A route with prerendered pages lists all its pages at build time, so a missing one is a 404.
  const complete = new Set(Object.values(prerendered).map((r) => r.srcRoute));
  const open = [...staticRoutes, ...dynamicRoutes.filter((r) => !complete.has(r.page)), ...redirects.filter((r) => !r.internal)].map((r) => new RegExp(r.regex));
  return {
    dir,
    resolves: (path) => path in prerendered || hasPage(dir, path) || existsSync(join("public", path)) || open.some((re) => re.test(path)),
  };
}

const build = existsSync("out") ? staticExport() : serverBuild();
if (!existsSync(build.dir)) {
  console.error("check-links: no build output, run next build first");
  process.exit(1);
}

const files = htmlFiles(build.dir);
const broken = new Set();
for (const file of files) {
  for (const [, href] of readFileSync(file, "utf8").matchAll(/<a\b[^>]*\shref="(\/(?!\/)[^"]*)"/g)) {
    const path = decodeURIComponent(href.split(/[?#]/)[0]).replace(/(.)\/$/, "$1");
    if (!SKIP.test(path) && !build.resolves(path)) broken.add(`${file.slice(build.dir.length)} -> ${href}`);
  }
}

if (broken.size) {
  console.error(`check-links: ${broken.size} link(s) to pages not in this build (unreleased or missing):\n${[...broken].join("\n")}`);
  process.exit(1);
}
console.log(`check-links ok: ${files.length} pages`);
