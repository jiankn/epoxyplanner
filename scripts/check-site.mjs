import {onRequest} from "../functions/_middleware.js";
import {createSiteSearch} from "../src/assets/site-search.js";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pages, site, redirects, redirectPresets } from "../src/data/publication.mjs";
import { calculate } from "../src/assets/calculator.js";
import { NON_EN_LOCALES, LOCALE_META, ROUTE_MAP } from "../src/data/i18n/routes.mjs";
import { guideTypes } from "../src/data/i18n/guide-worksheets.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const pageMap = new Map(pages.map(page => [page.slug, page]));
const url = slug => `${site.origin}/${slug ? slug + "/" : ""}`;
const html = new Map(pages.map(page => [page.slug, fs.readFileSync(path.join(dist, page.slug, "index.html"), "utf8")]));
const issues = [];
const check = (condition, message) => { if (!condition) issues.push(message); };
const decode = value => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
const attr = (tag, name) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] || "");
const searchIndexUrl = attr(html.get(""), "data-site-search");
const versionedSearchIndex = /^\/assets\/search-index\.[a-f0-9]{12}\.json$/.test(searchIndexUrl);
check(versionedSearchIndex, "Missing versioned search index URL");

for (const key of ["slug", "title", "description"]) {
  const values = pages.map(page => page[key]);
  check(new Set(values).size === values.length, `Duplicate ${key}`);
}
let forms = 0, adScripts = 0;
for (const page of pages) {
  const doc = html.get(page.slug);
  const name = page.slug || "/";
  check((doc.match(/<h1\b/g) || []).length === 1, `${name}: H1 count`);
  if (page.faq?.length) {
    check((doc.match(/<details class="faq">/g)||[]).length >= page.faq.length, `${name}: FAQ entries hidden or missing`);
    check(doc.includes('"FAQPage"'), `${name}: FAQ structured data missing`);
  }
  check(!doc.includes('aria-label="Breadcrumb"'), `${name}: visible breadcrumb`);
  check(doc.includes(`<link rel="canonical" href="${url(page.slug)}"`), `${name}: canonical`);
  check(doc.includes(`<meta name="robots" content="${page.indexable === false ? "noindex, follow" : "index, follow"}"`), `${name}: robots`);
  check(!doc.includes('"@type":"SearchAction"'), `${name}: unexpected SearchAction markup`);
  check(attr(doc, "data-site-search") === searchIndexUrl, `${name}: wrong search index URL`);
  const schemas = [];
  for (const block of doc.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { schemas.push(JSON.parse(block[1])); } catch { issues.push(`${name}: invalid JSON-LD`); }
  }
  const schema = type => schemas.find(node=>node["@type"]===type);
  check(schema("WebPage")?.url===url(page.slug),name+": wrong WebPage URL");
  if (page.pageType==="guide") check(schema("Article")?.mainEntityOfPage===url(page.slug),name+": wrong Article URL");
  const crumbs = schema("BreadcrumbList")?.itemListElement || [];
  const home = url(page.localeRootSlug || "");
  if (home === url(page.slug)) check(!crumbs.length,name+": self breadcrumb");
  else {
    check(crumbs[0]?.item===home && crumbs.at(-1)?.item===url(page.slug) &&
      crumbs.every((item,i)=>item.position===i+1 && item.name && item.item?.startsWith(home)),name+": wrong breadcrumb path");
    if (page.locale && page.locale !== "en") check(crumbs[0]?.name!=="Home" && crumbs.at(-1)?.name===page.h1,name+": untranslated breadcrumb");
  }
  for (const [, href] of doc.matchAll(/\bhref="([^"]*)"/g)) {
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const target = new URL(decode(href), url(page.slug));
    const slug = target.pathname.replace(/^\/+|\/+$/g, "");
    if (target.pathname.startsWith("/assets/")) {
      check(fs.existsSync(path.join(dist, target.pathname)), `${name}: missing asset ${href}`);
      if (target.pathname.endsWith(".css")) check(/\.[a-f0-9]{12}\.css$/.test(target.pathname), `${name}: stylesheet needs a content version`);
    }
    else if (!target.pathname.includes(".")) {
      check(pageMap.has(slug) || target.pathname.startsWith("/embed/"), `${name}: broken or redirected content link ${href}`);
      if (target.hash && html.has(slug)) check(html.get(slug).includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${name}: broken anchor ${href}`);
    }
  }
  for (const [, src] of doc.matchAll(/<(?:script|img)[^>]*\bsrc="([^"]*)"/g)) {
    if (src.startsWith("/")) {
      check(fs.existsSync(path.join(dist, src)), `${name}: missing asset ${src}`);
      if (src.endsWith(".js")) check(/\.[a-f0-9]{12}\.js$/.test(src), `${name}: script needs a content version`);
    }
  }
  const hasAdCode = doc.includes("pagead2.googlesyndication.com");
  if (hasAdCode) adScripts++;
  const key = page.canonicalKey ?? page.slug;
  if (guideTypes[key]) {
    check(doc.includes(`data-sheet="${guideTypes[key]}"`) &&
      /src="\/assets\/guide-sheet\.[a-f0-9]{12}\.js"/.test(doc) &&
      (doc.match(/<dd data-value="[^"]+" data-unit="[^"]*">[^<]*\d[^<]*<\/dd>/g) || []).length >= 3,
      name+": missing guide worksheet or static example");
  }
  if (!key) check(/src="\/assets\/instant\.[a-f0-9]{12}\.js"/.test(doc) &&
    !/src="\/assets\/calculator\./.test(doc), name+": homepage must load only the quick calculator");
  const permitted = !key || (["calculator","guide"].includes(page.pageType) &&
    !["about","privacy","terms","contact","faq","authors","guides","methodology","epoxy-resin-calculators-by-brand"].includes(key));
  check(hasAdCode === permitted && (doc.match(/adsbygoogle\.js\?client=ca-pub-3562784107542460/g)||[]).length === Number(permitted), name+": ad eligibility or publisher ID");
  const links = [...doc.matchAll(/<link rel="alternate" href="([^"]+)" hreflang="([^"]+)"/g)];
  const expectedCount = key === "faq" ? (page.slug==="faq" ? 0 : 5) : 7;
  check(links.length === expectedCount && new Set(links.map(m=>m[2])).size===expectedCount, name+": hreflang count");
  for (const [,href,language] of links) {
    const target = pages.find(p=>(p.canonicalKey ?? p.slug)===key && (p.locale || "en")===(language==="x-default"?"en":language));
    check(target && target.indexable!==false && url(target.slug)===href, name+": wrong alternate "+language);
  }
  if (page.locale && page.locale!=="en") {
    check(!/Enter the mixed volume|The short answer|Manufacturer kit sizes|From unit|Total mixed batch|Rate \(lb per|kit price \(\$\)|<small>EN<\/small>/.test(doc), name+": untranslated controls");
    if (key==="privacy") for (const term of ["localStorage","IP","AdSense","policies.google.com/technologies/partner-sites","#privacy-choices"]) check(doc.includes(term), name+": missing "+term);
    if (key==="epoxy-resin-calculators-by-brand") check((doc.match(/<tr><th><a href="https:/g)||[]).length>=14,name+": missing product references");
    if (page.pageType==="guide" && !page.embeddedCalculator) {
      if(key !== "epoxy-resin-calculators-by-brand") check(page.sections.some(section=>section.table?.rows?.length>=3) && doc.includes('class="data-table"'),name+": missing comparison");
      check(page.sections.some(s=>[s.body,...(s.points||[])].filter(row=>/\d/.test(row)).length>=2), name+": missing numerical comparison");
    }
  }
  for (const [lang, target] of Object.entries(page.alternates || {})) {
    check(pageMap.has(target) && pageMap.get(target).indexable !== false, `${name}: invalid hreflang ${lang}`);
    if (lang !== "x-default") check(pageMap.get(target)?.alternates?.[page.locale || "en"] === page.slug, `${name}: hreflang return ${lang}`);
  }
  const form = doc.match(/<form[^>]*class="calculator-root"[^>]*>([\s\S]*?)<\/form>/);
  if (form) {
    forms++;
    const data = { locale: page.locale || "en", numberLocale: page.numberLocale || "en-US", currency: page.currency || "USD", priceUnit: page.priceUnit || "gallon" };
    const defaultFields = form[1].replace(/<template\b[^>]*>[\s\S]*?<\/template>/g, "");
    for (const [tag] of defaultFields.matchAll(/<input\b[^>]*>/g)) {
      const name = attr(tag, "name");
      if (name) data[name] = attr(tag, "type") === "checkbox" ? /\bchecked\b/.test(tag) : attr(tag, "value");
    }
    for (const [, name, options] of defaultFields.matchAll(/<select[^>]*name="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
      const tags = [...options.matchAll(/<option\b[^>]*>/g)].map(m => m[0]);
      data[name] = attr(tags.find(tag => /\bselected\b/.test(tag)) || tags[0], "value");
    }
    const type = attr(form[0], "data-calculator-type");
    if (type === "instant") data.rateBasis = attr(form[0], "data-rate-basis");
    if (page.locale && page.locale !== "en") {
      for (const [field,value] of Object.entries(page.formDefaults || {})) check(data[field]===String(value),name+": default mismatch "+field);
      if (["countertop","river","deep-pour","totalboat-kits"].includes(type)) check(doc.includes("data-calculation-table"),name+": no result table");
      const noLimits = ["instant", "garage-floor", "area-cost", "local-floor", "local-price", "mix-ratio", "floor-cost", "floor-budget", "totalboat-kits", "converter", "pricing", "flake", "film-thickness", "cost"].includes(type);
      const pouring = type === "river" || type === "deep-pour";
      const limitFields = Object.keys(data).filter(key => key.startsWith("max"));
      if (noLimits) {
        check(!limitFields.length, `${name}: unexpected product limit fields`);
      } else if (pouring) {
        check(limitFields.length === 3 && ["maxDepth", "maxBatchLiters", "maxLayerLiters"].every(key => limitFields.includes(key)), `${name}: wrong pouring limit field names`);
      } else {
        check(limitFields.length === 2 && ["maxDepth", "maxBatchLiters"].every(key => limitFields.includes(key)), `${name}: wrong product limit field names`);
      }
    }
    try {
      const result = calculate(type, data);
      if(page.locale && page.locale!=="en"){
        const sample = {instant:36*2*1.07/4, "seal-coat":0.99, river:11.4912, countertop:7.04, "deep-pour":23.1, "void-fill":0.4428}[type];
        if(sample) check(Math.abs(result.recommendedLiters-sample)<1e-7,name+": wrong default volume");
        if(type==="cost") check(data.costUnit==="liters" && Math.abs(result.projectedCost-(page.locale==="pt-BR"?459:151.2))<1e-6,name+": wrong default price");
      }
      check(Boolean(result.primary) && !/NaN|Infinity|∞|--/.test(result.primary), `${name}: invalid default result`);
    } catch (error) { issues.push(`${name}: default calculation: ${error.message}`); }
  }
}

const sitemapFiles = ["sitemap-calculators.xml", "sitemap-guides.xml", "sitemap-site.xml"];
const locations = sitemapFiles.flatMap(file => [...fs.readFileSync(path.join(dist, file), "utf8").matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1]));
const expected = pages.filter(page => page.indexable !== false && page.includeInSitemap !== false).map(page => url(page.slug));
check(new Set(locations).size === locations.length, "Duplicate sitemap URL");
check(locations.length === expected.length && expected.every(location => locations.includes(location)), "Sitemap differs from canonical indexable pages");
if (versionedSearchIndex) {
  const index = fs.readFileSync(path.join(dist, searchIndexUrl), "utf8");
  const entries=JSON.parse(index);
  for(const locale of ["en",...NON_EN_LOCALES]){
    const localFile = searchIndexUrl.replace("search-index.",`search-index-${locale}.`);
    const subset = JSON.parse(fs.readFileSync(path.join(dist,localFile),"utf8"));
    check(JSON.stringify(subset)===JSON.stringify(entries.filter(entry=>entry.locale===locale)),locale+": stale local search index");
  }
  const search=createSiteSearch(entries);
  for(const page of pages.filter(p=>p.locale && p.locale!=="en")) {
    const entry=entries.find(e=>e.path==="/"+page.slug+"/");
    for(const term of [page.primaryKeyword,...page.supportingKeywords]) {
      check(entry?.keywords.includes(term), page.slug+": missing search term "+term);
    }
    for(const term of [page.primaryKeyword,...page.searchAliases]) {
      check(search(term,page.locale)[0]?.path===entry?.path,page.slug+": wrong search result for "+term);
    }
  }
  const indexedUrls = entries.map(({ path: entryPath }) => `${site.origin}${entryPath}`);
  check(indexedUrls.length === expected.length && new Set(indexedUrls).size === expected.length && expected.every((location) => indexedUrls.includes(location)), "Search index differs from canonical indexable pages");
  check(index === fs.readFileSync(path.join(dist, "assets", "search-index.json"), "utf8"), "Search index fallback is out of date");
}
// Exercise the actual generated worker routes as well as the source map.
const localRequest = slug => onRequest({
  request:new Request(url(slug)),next:()=>new Response(null,{status:html.has(slug)?200:404})
});
// Independent live snapshot. A change to the catalog and its generated routes
// must not silently remove a deployed URL or change a redirect's query string.
{
  const migrated = JSON.parse(fs.readFileSync(path.join(root,"tests/fixtures/localized-migrations.json"), "utf8"));
  const live = JSON.parse(fs.readFileSync(path.join(root, "tests/fixtures/production-urls-2026-12-13.json"), "utf8"));
  for (const route of live.pages) {
    check(locations.includes(site.origin + route), route + ": published URL missing from sitemap");
  }
  for (const [route, canonical] of Object.entries(live.noindex)) {
    const doc = fs.readFileSync(path.join(dist, route, "index.html"), "utf8");
    check(doc.includes('<meta name="robots" content="noindex, follow"') &&
      doc.includes(`<link rel="canonical" href="${canonical}"`), route + ": changed indexing or canonical");
  }
  const staticRoutes = new Set(fs.readFileSync(path.join(dist, "_redirects"), "utf8").split(/\r?\n/));
  for (const page of pages.filter(p=>p.slug)) {
    const canonical = url(page.slug);
    check(staticRoutes.has(`/${page.slug} /${page.slug}/ 301`),page.slug+": missing slash normalization");
    const res = await onRequest({request:new Request(`http://www.epoxyplanner.com/${page.slug}?ref=check`)});
    check(res.status===301 && res.headers.get("location")===canonical+"?ref=check" &&
      staticRoutes.has(`http://www.epoxyplanner.com/${page.slug} ${canonical} 301`),page.slug+": combined redirect");
  }
  for (const route of Object.keys(migrated)) check(Object.hasOwn(live.redirects,route), route+": unknown migration");
  for (const [route, previous] of Object.entries(live.redirects)) {
    const target = migrated[route] ?? previous;
    const slug = route.slice(1,-1);
    const res = await localRequest(slug);
    if (target === 200) {
      check(res.status === 200 && locations.includes(site.origin+route) && html.has(slug)
        && ![...staticRoutes].some(line=>line.startsWith(route+" ") ||
          (line.startsWith(route.slice(0,-1)+" ") && line !== `${route.slice(0,-1)} ${route} 301`)),route+": missing promoted page");
      continue;
    }
    check(staticRoutes.has(`http://www.epoxyplanner.com${route} ${site.origin}${target} 301`),route+": chained host redirect");
    check(staticRoutes.has(`${route.slice(0,-1)} ${target} 301`),route+": missing slashless redirect");
    check(res.status === 301 && res.headers.get("location") === site.origin + target &&
      staticRoutes.has(`${route} ${target} 301`), route + ": deployed redirect changed");
  }
}
for (const page of pages.filter(p=>p.locale && p.locale!=="en")) {
  check((await localRequest(page.slug)).status===200,page.slug+": missing local landing page");
}
for (const [from,to] of Object.entries(redirects)) {
  const res=await localRequest(from);
  const target = new URL(url(to));
  target.search = new URLSearchParams(redirectPresets[from] || {}).toString();
  check(res.status===301 && res.headers.get("location")===target.href,from+": incorrect redirect");
}
for (const [from, to] of Object.entries(redirects)) {
  check(!pageMap.has(from), `${from}: both redirect and page`);
  check(pageMap.has(to) && !redirects[to], `${from}: missing target or redirect chain`);
}
for (const from of Object.keys(redirectPresets)) check(Boolean(redirects[from]), `${from}: orphan redirect preset`);
for (const file of fs.readdirSync(path.join(dist, "assets")).filter(file => /\.[a-f0-9]{12}\.js$/.test(file))) {
  const script = fs.readFileSync(path.join(dist, "assets", file), "utf8");
  for (const [, dependency] of script.matchAll(/from\s+["']\.\/([^"']+)["']/g)) {
    check(/\.[a-f0-9]{12}\.js$/.test(dependency), `${file}: module dependency needs a content version`);
    check(fs.existsSync(path.join(dist, "assets", dependency)), `${file}: missing module ${dependency}`);
  }
}
check(fs.readFileSync(path.join(dist, "robots.txt"), "utf8").includes("Allow: /"), "robots must allow review access");
check(fs.readFileSync(path.join(dist, "ads.txt"), "utf8").trim() === "google.com, pub-3562784107542460, DIRECT, f08c47fec0942fa0", "ads.txt seller mismatch");

// Verify localized 404 pages and report/enforce per-locale i18n coverage.
const totalCanonicalPages = Object.keys(ROUTE_MAP).length;
const localeCounts = {};
for (const locale of NON_EN_LOCALES) {
  const { prefix, htmlLang } = LOCALE_META[locale];
  const nfPath = path.join(dist, prefix, "404.html");
  check(fs.existsSync(nfPath), `${prefix}/404.html: missing localized 404`);
  if (fs.existsSync(nfPath)) {
    const nfDoc = fs.readFileSync(nfPath, "utf8");
    check(nfDoc.includes(`<html lang="${htmlLang}">`), `${prefix}/404.html: wrong html lang`);
    check(nfDoc.includes('<meta name="robots" content="noindex, follow"'), `${prefix}/404.html: missing noindex`);
    check(!nfDoc.includes("pagead2.googlesyndication.com"), `${prefix}/404.html: unexpected ad loader`);
  }
  const localePages = pages.filter((p) => p.locale === locale);
  localeCounts[locale] = localePages.length;
  check(localePages.length===totalCanonicalPages, locale+": incomplete localization");
  for (const p of localePages) {
    const doc = html.get(p.slug);
    check(!doc.includes("<small>EN</small>"), `${p.slug}: leaked <small>EN</small> badge in full locale`);
    check(!doc.includes(" (EN)</a>"), `${p.slug}: leaked (EN) link suffix in full locale`);
  }
}

assert.equal(issues.length, 0, issues.join("\n"));
const localeSummary = Object.entries(localeCounts).map(([k, v]) => `${k}:${v}/${totalCanonicalPages}`).join(", ");
console.log(`Checked ${pages.length} pages, ${forms} working default forms, ${locations.length} sitemap URLs, ${Object.keys(redirects).length} redirects, ${adScripts} AdSense loaders, and i18n (${localeSummary}).`);
