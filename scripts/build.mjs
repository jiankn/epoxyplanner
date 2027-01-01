import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { marker, fingerprint, indexablePaths } from "./indexnow-release.mjs";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const distRoot = path.join(projectRoot, "dist");

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const match = trimmed.match(/^([\w.-]+)\s*=\s*(.*)$/);
    if (!match) continue;

    const [, key, rawValue] = match;
    if (process.env[key]) continue;

    let value = rawValue.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  }
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(target, contents) {
  ensureDir(path.dirname(target));
  fs.writeFileSync(target, contents, "utf8");
}

function copyFile(source, target) {
  ensureDir(path.dirname(target));
  fs.copyFileSync(source, target);
}

function urlForPath(site, slug = "") {
  return slug ? `${site.origin}/${slug}/` : `${site.origin}/`;
}

function buildFunctionRoutes({ pages, redirects, redirectPresets, embeds }) {
  const routes = [...pages.map((page) => page.slug), ...embeds.map((embed) => embed.slug)]
    .map((slug) => (slug ? `/${slug}/` : "/"))
    .sort((a, b) => a.localeCompare(b));
  const routeList = routes.map((route) => `  ${JSON.stringify(route)}`).join(",\n");
  const redirectList = Object.entries(redirects)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([from, to]) => `  [${JSON.stringify(`/${from}/`)}, ${JSON.stringify(`/${to}/`)}]`)
    .join(",\n");
  const presetList = Object.entries(redirectPresets).map(([slug, values]) => `  [${JSON.stringify(`/${slug}/`)}, ${JSON.stringify(values)}]`).join(",\n");
  const contents = `export const HTML_ROUTES = new Set([\n${routeList}\n]);\n\nexport const REDIRECTS = new Map([\n${redirectList}\n]);\n\nexport const REDIRECT_PRESETS = new Map([\n${presetList}\n]);\n`;
  writeFile(path.join(projectRoot, "functions", "_generated-routes.js"), contents);
}

function buildSitemaps({ site, pages, renderSitemapIndex, renderSitemapSection }) {
  const calculatorPages = pages.filter((page) => page.category === "calculator" || page.category === "converter");
  const guidePages = pages.filter((page) => page.category === "guide");
  const sitePages = pages.filter((page) => page.category === "info" || page.slug === "");
  const sitemapIndex = renderSitemapIndex([
    `${site.origin}/sitemap-calculators.xml`,
    `${site.origin}/sitemap-guides.xml`,
    `${site.origin}/sitemap-site.xml`
  ]);

  writeFile(path.join(distRoot, "sitemap-calculators.xml"), renderSitemapSection(calculatorPages, site));
  writeFile(path.join(distRoot, "sitemap-guides.xml"), renderSitemapSection(guidePages, site));
  writeFile(path.join(distRoot, "sitemap-site.xml"), renderSitemapSection(sitePages, site));
  writeFile(path.join(distRoot, "sitemap-index.xml"), sitemapIndex);
  writeFile(path.join(distRoot, "sitemap.xml"), sitemapIndex);
}

function versionAssetReferences(html, assets) {
  return html.replace(/\b(href|src)="\/assets\/([^"]+)"/g, (match, attribute, file) =>
    assets.has(file) ? `${attribute}="/assets/${assets.get(file)}"` : match);
}

function buildPages({ site, pages, renderPage, assets, searchIndexUrl }) {
  const pageMap = new Map(pages.map((page) => [page.slug, page]));
  const context = { site, pages, pageMap, searchIndexUrl, urlForPath: (slug = "") => urlForPath(site, slug) };

  for (const page of pages) {
    const html = renderPage(page, context);
    const outputDir = page.slug ? path.join(distRoot, page.slug) : distRoot;
    writeFile(path.join(outputDir, "index.html"), versionAssetReferences(html, assets));
  }
}

function buildSearchIndex(pages) {
  const aliases = {
    "garage-floor-epoxy-calculator": ["garage cost", "garage quote"],
    "epoxy-floor-coverage-calculator": ["floor coverage", "floor paint coverage"],
    "river-table-epoxy-calculator": ["river table", "live edge river"],
    "epoxy-mixing-ratio-guide": ["mix ratio", "mixing ratio calculator", "resin hardener calculator"],
    "epoxy-flake-calculator": ["floor paint chips", "vinyl flakes"]
  };
  const entries = pages
    .filter((page) => page.indexable !== false && page.includeInSitemap !== false)
    .map((page) => ({
      path: page.slug ? `/${page.slug}/` : "/",
      title: page.h1,
      description: page.description,
      type: page.category,
      locale: page.locale || "en",
      keywords: [...new Set([page.title, page.primaryKeyword, ...(page.supportingKeywords || []), ...(page.searchAliases || []), ...(aliases[page.slug] || [])].filter(Boolean))]
    }));
  const index = JSON.stringify(entries);
  const version = createHash("sha256").update(index).digest("hex").slice(0, 12);
  const file = `assets/search-index.${version}.json`;
  for (const locale of new Set(entries.map(entry => entry.locale))) {
    const subset = entries.filter(entry => entry.locale === locale);
    writeFile(path.join(distRoot, file.replace("search-index.",`search-index-${locale}.`)), JSON.stringify(subset));
  }
  writeFile(path.join(distRoot, file), index);
  writeFile(path.join(distRoot, "assets", "search-index.json"), index);
  return `/${file}`;
}

// 嵌入版计算器：不进 sitemap，页面本身 noindex
function buildEmbeds({ site, pages, embeds, renderEmbedPage, assets }) {
  const pageMap = new Map(pages.map((page) => [page.slug, page]));
  for (const embed of embeds) {
    writeFile(path.join(distRoot, embed.slug, "index.html"), versionAssetReferences(renderEmbedPage(embed, { site, pageMap }), assets));
  }
}

function buildAssets() {
  const files = ["site.css", "site.js", "diagram-viewer.js", "project-check.js", "project-records.js", "check-math.js", "checks.css", "site-search.js", "material-plan.js", "csv.js", "floor-plan.js", "examples.js", "calculator.js", "instant.js", "number-format.js", "tool-text.js", "planner-text.js", "project-math.js", "floor-cost-rates.js", "totalboat-tabletop-kits.js", "pour-products.js"];
  files.push("guide-math.js", "guide-sheet.js", "clarity.js");
  const lessonsDir = path.join(projectRoot, "src/assets/lessons");
  for (const file of fs.readdirSync(lessonsDir)) {
    if (/\.(webp|mp4)$/.test(file)) copyFile(path.join(lessonsDir,file),path.join(distRoot,"assets/lessons",file));
  }
  const sources = new Map(files.map(file => [file, fs.readFileSync(path.join(projectRoot, "src", "assets", file), "utf8").replace(/\r\n/g, "\n")]));
  const assets = new Map();
  const pending = new Set();
  function emit(file) {
    if (assets.has(file)) return assets.get(file);
    if (pending.has(file) || !sources.has(file)) throw new Error(`Invalid asset dependency: ${file}`);
    pending.add(file);
    const source = sources.get(file);
    const contents = file.endsWith(".js")
      ? source.replace(/(from\s+["']\.\/)([^"']+)(["'])/g, (_, prefix, dependency, quote) =>
          prefix + emit(dependency) + quote)
      : source;
    const version = createHash("sha256").update(contents).digest("hex").slice(0,12);
    const name = file.replace(/(\.[^.]+)$/, `.${version}$1`);
    assets.set(file,name);
    pending.delete(file);
    writeFile(path.join(distRoot, "assets", name), contents);
    writeFile(path.join(distRoot, "assets", file), contents);
    return name;
  }
  for (const file of files) emit(file);
  for (const name of ["inter.woff2", "inter-OFL.txt"]) copyFile(path.join(projectRoot, "src", "assets", name), path.join(distRoot, "assets", name));
  copyFile(path.join(projectRoot, "src", "assets", "favicon.svg"), path.join(distRoot, "assets", "favicon.svg"));
  copyFile(path.join(projectRoot, "src", "assets", "favicon-32.png"), path.join(distRoot, "assets", "favicon-32.png"));
  copyFile(path.join(projectRoot, "src", "assets", "apple-touch-icon.png"), path.join(distRoot, "assets", "apple-touch-icon.png"));
  copyFile(path.join(projectRoot, "src", "assets", "og-image.png"), path.join(distRoot, "assets", "og-image.png"));
  copyFile(path.join(projectRoot, "src", "assets", "logo.svg"), path.join(distRoot, "assets", "logo.svg"));
  const imagesDir = path.join(projectRoot, "src", "assets", "images");
  if (fs.existsSync(imagesDir)) {
    for (const file of fs.readdirSync(imagesDir)) {
      if (file !== "blue-resin.png" && /\.(png|webp|jpg|jpeg|svg)$/i.test(file)) {
        copyFile(path.join(imagesDir, file), path.join(distRoot, "assets", "images", file));
      }
    }
  }
  return assets;
}

async function main() {
  loadDotEnv(path.join(projectRoot, ".env"));

  const [{ site, pages, redirects, redirectPresets }, { renderPage, renderEmbedPage, EMBEDS: embeds, renderNotFound, renderRobots, renderSitemapIndex, renderSitemapSection }, { NON_EN_LOCALES, LOCALE_META }] = await Promise.all([
    import("../src/data/publication.mjs"),
    import("../src/templates/render.mjs"),
    import("../src/data/i18n/routes.mjs")
  ]);
  const { INDEXNOW_KEY } = await import("./indexnow-key.mjs");

  fs.rmSync(distRoot, { recursive: true, force: true });
  ensureDir(distRoot);
  buildFunctionRoutes({ pages, redirects, redirectPresets, embeds });
  const assets = buildAssets();
  const searchIndexUrl = buildSearchIndex(pages);
  buildPages({ site, pages, renderPage, assets, searchIndexUrl });
  writeFile(path.join(distRoot, marker), fingerprint(distRoot, indexablePaths(pages)));
  buildEmbeds({ site, pages, embeds, renderEmbedPage, assets });
  buildSitemaps({ site, pages, renderSitemapIndex, renderSitemapSection });
  const publishedSlugs = new Set(pages.map((page) => page.slug));
  writeFile(path.join(distRoot, "404.html"), versionAssetReferences(renderNotFound(site, searchIndexUrl, "en", publishedSlugs), assets));
  for (const locale of NON_EN_LOCALES) {
    const prefix = LOCALE_META[locale].prefix;
    writeFile(path.join(distRoot, prefix, "404.html"), versionAssetReferences(renderNotFound(site, searchIndexUrl, locale, publishedSlugs), assets));
  }
  writeFile(path.join(distRoot, "robots.txt"), renderRobots(site));
  writeFile(path.join(distRoot, "ads.txt"), "google.com, pub-3562784107542460, DIRECT, f08c47fec0942fa0\n");
  writeFile(path.join(distRoot, ".nojekyll"), "");
  // IndexNow 验证文件：Bing 等搜索引擎通过它确认 key 归属
  writeFile(path.join(distRoot, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);

  // Path-level fallback for static hosts. Cloudflare host redirects are handled by functions/_middleware.js.
  const aliases = Object.entries(redirects).flatMap(([from,to])=>{
    const query = redirectPresets[from] ? `?${new URLSearchParams(redirectPresets[from])}` : "";
    return [`/${from}/`, `/${from}`].map(pathname=>[pathname,`/${to}/${query}`]);
  });
  const slashless = [...pages,...embeds].filter(p=>p.slug).map(p=>[`/${p.slug}`,`/${p.slug}/`]);
  const origins = ["http://epoxyplanner.com","http://www.epoxyplanner.com","https://www.epoxyplanner.com"];
  const canonicalPaths = [...aliases,...slashless];
  const redirectsContent = [
    ...origins.flatMap(origin => canonicalPaths.map(([from,to])=>`${origin}${from} ${site.origin}${to} 301`)),
    ...origins.map(origin=>`${origin}/* ${site.origin}/:splat 301`),
    ...canonicalPaths.map(([from,to])=>`${from} ${to} 301`)
  ].join("\n") + "\n";
  writeFile(path.join(distRoot, "_redirects"), redirectsContent);
  console.log(`Built ${pages.length} pages into ${distRoot}`);
}

await main();

// A Pages build runs independently of GitHub Actions. Fail the build itself on local checks.
if (process.env.CF_PAGES === "1") {
  const tests = fs.readdirSync(path.join(projectRoot, "tests")).filter(name=>name.endsWith(".test.mjs"));
  if (!tests.length) throw new Error("No release tests found.");
  const run = (...args) => execFileSync(process.execPath, args, { cwd: projectRoot, stdio: "inherit" });
  run("--test", ...tests.map(name=>path.join("tests",name)));
  run("scripts/check-site.mjs");
}
