import test from "node:test";
import assert from "node:assert/strict";
import { pages as catalogPages } from "../src/data/site.mjs";
import {
  SUPPORTED_LOCALES,
  NON_EN_LOCALES,
  LOCALE_META,
  ROUTE_MAP,
  getCanonicalKey,
  getLocalizedSlug,
  detectLocaleFromPath,
  resolveLocaleTarget,
  applyCanonicalAlternates
} from "../src/data/i18n/routes.mjs";
import { UI_LOCALES, getUiLocale } from "../src/data/i18n/ui-locales.mjs";
import { plannerText } from "../src/assets/planner-text.js";
import { onRequest } from "../functions/_middleware.js";

test("ROUTE_MAP covers all 47 English pages with unique non-colliding slugs across all 6 locales", () => {
  const enSlugs = catalogPages.filter((p) => !p.locale || p.locale === "en").map((p) => p.slug);
  assert.equal(enSlugs.length, 47);
  assert.equal(Object.keys(ROUTE_MAP).length, 47);

  const allSlugs = new Set();
  for (const enSlug of enSlugs) {
    assert.ok(Object.hasOwn(ROUTE_MAP, enSlug), `Missing ROUTE_MAP entry for "${enSlug}"`);
    const entry = ROUTE_MAP[enSlug];
    for (const locale of SUPPORTED_LOCALES) {
      assert.equal(typeof entry[locale], "string", `${enSlug} missing locale ${locale}`);
      const slug = entry[locale];
      if (locale !== "en") {
        const prefix = LOCALE_META[locale].prefix;
        assert.ok(slug === prefix || slug.startsWith(`${prefix}/`), `${slug} must start with ${prefix}`);
      }
      assert.ok(!allSlugs.has(slug), `Duplicate slug in ROUTE_MAP: ${slug}`);
      allSlugs.add(slug);
      assert.equal(getCanonicalKey(slug), enSlug);
      assert.equal(getLocalizedSlug(enSlug, locale), slug);
    }
  }
  assert.equal(allSlugs.size, 47 * 6);
});

test("ROUTE_MAP locks all 20 protected GSC URLs and 10 legacy garage/volume URLs", () => {
  const expected = [
    ["", "pt-BR", "pt-br"],
    ["", "es", "es"],
    ["", "fr", "fr"],
    ["", "de", "de"],
    ["", "it", "it"],
    ["epoxy-coverage-calculator", "pt-BR", "pt-br/consumo-resina-epoxi-por-m2"],
    ["epoxy-coverage-calculator", "es", "es/consumo-resina-epoxi-por-m2"],
    ["epoxy-coverage-calculator", "fr", "fr/quantite-resine-epoxy-par-m2"],
    ["epoxy-coverage-calculator", "de", "de/epoxidharz-verbrauch-pro-m2"],
    ["epoxy-coverage-calculator", "it", "it/consumo-resina-epossidica-m2"],
    ["epoxy-floor-coverage-calculator", "pt-BR", "pt-br/calculadora-piso-epoxi"],
    ["epoxy-floor-coverage-calculator", "es", "es/calculadora-suelo-epoxi"],
    ["epoxy-floor-coverage-calculator", "fr", "fr/calculateur-sol-epoxy"],
    ["epoxy-floor-coverage-calculator", "de", "de/epoxidboden-rechner"],
    ["epoxy-floor-coverage-calculator", "it", "it/calcolatore-pavimento-epossidico"],
    ["epoxy-flooring-cost-calculator", "pt-BR", "pt-br/preco-piso-epoxi-m2"],
    ["epoxy-flooring-cost-calculator", "es", "es/precio-suelo-epoxi-m2"],
    ["epoxy-flooring-cost-calculator", "fr", "fr/prix-resine-epoxy-m2"],
    ["epoxy-flooring-cost-calculator", "de", "de/epoxidharz-kosten-pro-m2"],
    ["epoxy-flooring-cost-calculator", "it", "it/prezzo-pavimento-resina-epossidica-m2"],
    ["garage-floor-epoxy-calculator", "pt-BR", "pt-br/piso-epoxi-garagem-preco"],
    ["garage-floor-epoxy-calculator", "es", "es/precio-epoxi-garaje"],
    ["garage-floor-epoxy-calculator", "fr", "fr/prix-sol-garage-epoxy"],
    ["garage-floor-epoxy-calculator", "de", "de/garagenboden-epoxidharz-kosten"],
    ["garage-floor-epoxy-calculator", "it", "it/costo-pavimento-epossidico-garage"],
    ["epoxy-calculator", "pt-BR", "pt-br/calculadora-volume-resina-epoxi"],
    ["epoxy-calculator", "es", "es/calculadora-volumen-resina-epoxi"],
    ["epoxy-calculator", "fr", "fr/calculateur-volume-resine-epoxy"],
    ["epoxy-calculator", "de", "de/epoxidharz-volumen-rechner"],
    ["epoxy-calculator", "it", "it/calcolatore-volume-resina-epossidica"]
  ];
  for (const [key, locale, slug] of expected) {
    assert.equal(getLocalizedSlug(key, locale), slug);
  }
});

test("resolveLocaleTarget and applyCanonicalAlternates handle partial and full publication cleanly", () => {
  const partial = new Set(["fr/quantite-resine-epoxy-par-m2"]);
  assert.deepEqual(resolveLocaleTarget("epoxy-coverage-calculator", "fr", partial), {
    slug: "fr/quantite-resine-epoxy-par-m2",
    isLocal: true,
    locale: "fr"
  });
  assert.deepEqual(resolveLocaleTarget("epoxy-cost-calculator", "fr", partial), {
    slug: "epoxy-cost-calculator",
    isLocal: false,
    locale: "en"
  });

  const sample = [
    { slug: "epoxy-cost-calculator", locale: "en", indexable: true },
    { slug: "fr/cout-resine-epoxy", locale: "fr", indexable: true },
    { slug: "de/epoxidharz-preis-rechner", locale: "de", indexable: true }
  ];
  applyCanonicalAlternates(sample);
  for (const p of sample) {
    assert.deepEqual(p.alternates, {
      en: "epoxy-cost-calculator",
      fr: "fr/cout-resine-epoxy",
      de: "de/epoxidharz-preis-rechner",
      "x-default": "epoxy-cost-calculator"
    });
  }
});

test("UI_LOCALES and plannerText cover all 6 locales cleanly", () => {
  const plannerKeys = [
    "skip", "priceLiter", "moldMethod", "geometry", "capacity", "capacityMl",
    "cubeBlank", "measuredDice", "pieces", "combinedFees", "perPiece",
    "revenue", "directCost", "laborCost", "sellingFees", "profit",
    "resinMl", "resinPrice", "supplies", "packaging", "laborHours",
    "hourlyRate", "overhead", "failurePct", "feePct", "fixedFee",
    "marginPct", "pricingNote", "pricingBreakdown", "pricingFormula",
    "purchase", "optional", "sealNote"
  ];
  for (const locale of SUPPORTED_LOCALES) {
    const ui = getUiLocale(locale);
    assert.ok(ui.notFound?.h1 && ui.notFound?.links?.length === 3, `Incomplete notFound for ${locale}`);
    assert.ok(ui.footerLabels?.guides && ui.footerLabels?.methodology, `Incomplete footerLabels for ${locale}`);
    if (locale !== "en") {
      assert.ok(Object.keys(ui.formReplacements).length >= 30, `Sparse formReplacements for ${locale}`);
    }
    for (const key of plannerKeys) {
      const text = plannerText(locale, key);
      assert.ok(text && text !== key, `Missing plannerText(${locale}, ${key})`);
      if (locale !== "en" && !(locale === "de" && key === "optional")) {
        assert.notEqual(text, plannerText("en", key), `Untranslated plannerText(${locale}, ${key})`);
      }
    }
  }
});

test("middleware returns localized noindex 404 pages for all 5 non-English prefixes", async () => {
  assert.equal(detectLocaleFromPath("/pt-br/nao-existe/"), "pt-BR");
  assert.equal(detectLocaleFromPath("/de/unbekannt/"), "de");

  for (const locale of NON_EN_LOCALES) {
    const { prefix, htmlLang } = LOCALE_META[locale];
    const response = await onRequest({
      request: new Request(`https://epoxyplanner.com/${prefix}/missing-phase1-check/`),
      next: () => new Response("ok", { status: 200 })
    });
    assert.equal(response.status, 404, locale);
    assert.match(response.headers.get("x-robots-tag"), /noindex/);
    const body = await response.text();
    assert.ok(body.includes(`<html lang="${htmlLang}">`), `${locale}: missing html lang`);
    assert.ok(body.includes(`href="/${prefix}/"`), `${locale}: missing native home link`);
    assert.doesNotMatch(body, /pagead2\.googlesyndication/);
  }
});

test("combine origin, path and slash fixes and keep local error pages unindexable",async()=>{
  const request = url => onRequest({request:new Request(url),next:()=>new Response("ok")});
  for (const locale of NON_EN_LOCALES) {
    const {prefix,htmlLang} = LOCALE_META[locale];
    const dest = await request(`http://www.epoxyplanner.com/${prefix}?ref=unit`);
    assert.equal(dest.status,301);
    assert.equal(dest.headers.get("location"),`https://epoxyplanner.com/${prefix}/?ref=unit`);
    const missing = await request(`https://epoxyplanner.com/${prefix}/404.html`);
    assert.equal(missing.status,404);
    assert.ok((await missing.text()).includes(`<html lang="${htmlLang}">`));
  }
});
