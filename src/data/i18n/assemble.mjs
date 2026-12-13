import { addGuideComparison } from "./guide-comparisons.mjs";
import { labels } from "../label-library.mjs";
import {
  NON_EN_LOCALES,
  LOCALE_META,
  ROUTE_MAP,
  getLocalizedSlug,
  applyCanonicalAlternates
} from "./routes.mjs";
import { getUiLocale } from "./ui-locales.mjs";
import { HOME_LOCALES } from "./home-locales.mjs";
import { ptBrCalculators } from "./pt-br/calculators.mjs";
import { esCalculators } from "./es/calculators.mjs";
import { frCalculators } from "./fr/calculators.mjs";
import { deCalculators } from "./de/calculators.mjs";
import { itCalculators } from "./it/calculators.mjs";
import { ptBrGuidesInfo } from "./pt-br/guides-info.mjs";
import { esGuidesInfo } from "./es/guides-info.mjs";
import { frGuidesInfo } from "./fr/guides-info.mjs";
import { deGuidesInfo } from "./de/guides-info.mjs";
import { itGuidesInfo } from "./it/guides-info.mjs";

const LASTMOD = "2026-12-13";

const CALCULATORS_BY_LOCALE = {
  "pt-BR": ptBrCalculators,
  es: esCalculators,
  fr: frCalculators,
  de: deCalculators,
  it: itCalculators
};

const GUIDES_INFO_BY_LOCALE = {
  "pt-BR": ptBrGuidesInfo,
  es: esGuidesInfo,
  fr: frGuidesInfo,
  de: deGuidesInfo,
  it: itGuidesInfo
};

const FOOTER_CANONICAL_KEYS = [
  "epoxy-calculator",
  "guides",
  "methodology",
  "about",
  "authors",
  "faq",
  "contact"
];

// Dedicated 4-shape volume calculator SEO keywords (distinct from localized Instant Home root keywords).
const VOLUME_SEO_META = {
  "pt-BR": {
    title: "Calculadora de Volume de Resina Epóxi: Moldes, Cilindros, Esferas e Cubos (mL e L)",
    h1: "Calculadora de Volume de Resina Epóxi",
    primaryKeyword: "calculadora volume resina epoxi",
    supportingKeywords: ["volume resina epoxi ml litros", "calcular volume resina molde", "calculo volume resina"],
    searchAliases: ["volume de resina epoxi", "calcular volume de resina"]
  },
  es: {
    title: "Calculadora de Volumen de Resina Epoxi: Moldes, Cilindros, Esferas y Cubos (ml y L)",
    h1: "Calculadora de Volumen de Resina Epoxi",
    primaryKeyword: "calculadora volumen resina epoxi",
    supportingKeywords: ["volumen resina epoxi ml litros", "calcular volumen resina molde", "calculo volumen resina"],
    searchAliases: ["volumen de resina epoxi", "calcular volumen de resina"]
  },
  fr: {
    title: "Calculateur de Volume de Résine Époxy : Moules, Cylindres, Sphères et Cubes (ml et L)",
    h1: "Calculateur de Volume de Résine Époxy",
    primaryKeyword: "calculateur volume resine epoxy",
    supportingKeywords: ["volume resine epoxy ml litres", "calculer volume resine moule", "calcul volume resine"],
    searchAliases: ["volume de resine epoxy", "calculer volume de resine"]
  },
  de: {
    title: "Epoxidharz-Volumenrechner: Formen, Zylinder, Kugeln & Würfel in ml und Liter",
    h1: "Epoxidharz-Volumenrechner",
    primaryKeyword: "epoxidharz volumen rechner",
    supportingKeywords: ["epoxidharz volumen berechnen", "harzvolumen ml liter", "volumen rechner giessharz"],
    searchAliases: ["harzvolumen rechner", "volumen epoxidharz berechnen"]
  },
  it: {
    title: "Calcolatore Volume Resina Epossidica: Stampi, Cilindri, Sfere e Cubi (ml e L)",
    h1: "Calcolatore Volume Resina Epossidica",
    primaryKeyword: "calcolatore volume resina epossidica",
    supportingKeywords: ["volume resina epossidica ml litri", "calcolare volume resina stampo", "calcolo volume resina"],
    searchAliases: ["volume resina epossidica", "calcolare volume resina"]
  }
};

// Protected core pages keep their locked GSC primary keywords, while searchAliases stay collision-free
// now that garage-floor and home pages have their own dedicated URLs.
const PROTECTED_SEARCH_META = {
  "pt-br/consumo-resina-epoxi-por-m2": {
    primaryKeyword: "consumo resina epóxi por m2",
    supportingKeywords: ["área, espessura e sobra", "1 kg de resina epóxi rende quantos m2", "rendimento porcelanato líquido m2"],
    searchAliases: ["1kg de resina rende quantos metros quadrados", "1kg de resina epóxi faz quantos metros quadrado"]
  },
  "pt-br/preco-piso-epoxi-m2": {
    primaryKeyword: "preço piso epóxi m2",
    supportingKeywords: ["custo por área e rendimento", "porcelanato líquido preço m2", "valor metro quadrado piso epóxi"],
    searchAliases: ["resina epoxi para piso qual valor do m2", "piso epoxi por metro quadrado"]
  },
  "pt-br/calculadora-piso-epoxi": {
    primaryKeyword: "calculadora piso epóxi",
    supportingKeywords: ["piso com rendimento do fabricante", "calcular o investimento em piso epoxi", "kits piso epóxi"],
    searchAliases: ["calcular o investimento em piso epoxi", "quanta resina epoxi para garagem"]
  },
  "es/consumo-resina-epoxi-por-m2": {
    primaryKeyword: "consumo resina epoxi por m2",
    supportingKeywords: ["superficie, espesor y margen", "cuánto cubre 1 litro de resina epoxi", "rendimiento resina epoxi por m2"],
    searchAliases: ["cuanto cubre 1 litro de resina epoxi", "cuantos litros de resina epoxi por metro cuadrado", "rendimiento resina epoxi por m2"]
  },
  "es/precio-suelo-epoxi-m2": {
    primaryKeyword: "precio suelo epoxi m2",
    supportingKeywords: ["coste por superficie y rendimiento", "suelo resina epoxi precio m2 españa", "presupuesto suelo epoxi m2"],
    searchAliases: ["suelo resina epoxi precio m2", "suelo resina epoxi precio m2 españa"]
  },
  "es/calculadora-suelo-epoxi": {
    primaryKeyword: "calculadora suelo epoxi",
    supportingKeywords: ["suelo con rendimiento del fabricante", "cuánta resina epoxi para garaje", "kits suelo epoxi"],
    searchAliases: ["cuanta resina epoxi para garaje", "calculadora de suelo epoxi"]
  },
  "fr/quantite-resine-epoxy-par-m2": {
    primaryKeyword: "quantité résine époxy par m2",
    supportingKeywords: ["surface, épaisseur et marge", "1 kg de résine époxy en litre", "consommation résine époxy m2"],
    searchAliases: ["1 kg de résine époxy en litre", "quantité de résine époxy au m2"]
  },
  "fr/prix-resine-epoxy-m2": {
    primaryKeyword: "prix résine époxy m2",
    supportingKeywords: ["budget selon surface, litres et épaisseur", "tarif sol résine époxy au m2", "devis sol époxy m2"],
    searchAliases: ["prix résine époxy au m2", "tarif sol résine époxy m2"]
  },
  "fr/calculateur-sol-epoxy": {
    primaryKeyword: "calculateur sol époxy",
    supportingKeywords: ["revêtement de sol avec rendement fabricant", "combien de résine époxy pour un garage", "kits sol époxy"],
    searchAliases: ["combien de resine epoxy pour un garage", "calculateur de sol epoxy"]
  },
  "de/epoxidharz-verbrauch-pro-m2": {
    primaryKeyword: "epoxidharz verbrauch pro m2",
    supportingKeywords: ["Beschichtungen nach Fläche und Schichtdicke", "wieviel epoxidharz pro m2", "1 kg epoxidharz reichweite"],
    searchAliases: ["wieviel epoxidharz pro m2 boden", "wieviel epoxidharz pro m2"]
  },
  "de/epoxidharz-kosten-pro-m2": {
    primaryKeyword: "epoxidharz kosten pro m2",
    supportingKeywords: ["Budget nach Fläche, Literpreis und Schichtdicke", "epoxidharz boden preis pro m2", "was kostet epoxidharz pro m2"],
    searchAliases: ["epoxidharz boden preis", "was kostet epoxidharz"]
  },
  "de/epoxidboden-rechner": {
    primaryKeyword: "epoxidboden rechner",
    supportingKeywords: ["Bodenbeschichtung mit Herstellerreichweite", "wie viel epoxidharz für garage", "epoxidharz boden gebinde"],
    searchAliases: ["wie viel epoxidharz fuer garage", "epoxidharz boden rechner"]
  },
  "it/consumo-resina-epossidica-m2": {
    primaryKeyword: "consumo resina epossidica m2",
    supportingKeywords: ["superficie, spessore e margine", "quanti kg di resina per mq", "resa resina epossidica mq"],
    searchAliases: ["quanti kg di resina per mq", "consumo resina epossidica mq"]
  },
  "it/prezzo-pavimento-resina-epossidica-m2": {
    primaryKeyword: "prezzo pavimento resina epossidica m2",
    supportingKeywords: ["costo per superficie e resa", "pavimento in resina epossidica prezzo", "pavimento epossidico costo mq"],
    searchAliases: ["pavimento in resina epossidica prezzo", "pavimento epossidico costo"]
  },
  "it/calcolatore-pavimento-epossidico": {
    primaryKeyword: "calcolatore pavimento epossidico",
    supportingKeywords: ["pavimento con resa del produttore", "quanta resina epossidica per garage", "kit pavimento resina"],
    searchAliases: ["quanta resina epossidica per garage", "calcolo pavimento resina epossidica"]
  }
};

// Pure-synonym redirects retained after promoting the 5 volume and 5 garage-floor URLs to live pages.
export const retainedLanguageAliases = {
  "de/epoxidharz-rechner": "de",
  "de/wie-viel-epoxidharz-brauche-ich": "de",
  "de/wie-viel-epoxidharz-fuer-garage": "de/epoxidboden-rechner",
  "fr/calculateur-resine-epoxy": "fr",
  "fr/combien-de-resine-epoxy-faut-il": "fr",
  "fr/combien-de-resine-epoxy-pour-un-garage": "fr/calculateur-sol-epoxy",
  "pt-br/calculadora-resina-epoxi": "pt-br",
  "pt-br/quanta-resina-epoxi-preciso": "pt-br",
  "pt-br/quanta-resina-epoxi-para-garagem": "pt-br/calculadora-piso-epoxi",
  "es/calculadora-resina-epoxi": "es",
  "es/cuanta-resina-epoxi-necesito": "es",
  "es/cuanta-resina-epoxi-para-garaje": "es/calculadora-suelo-epoxi",
  "it/calcolatore-resina-epossidica": "it",
  "it/quanta-resina-epossidica-serve": "it",
  "it/quanta-resina-epossidica-per-garage": "it/calcolatore-pavimento-epossidico"
};

// Targeted GSC quick-answer enrichment on protected pt-BR pages (never replaces URL or primary keyword).
const PROTECTED_EXTRA_SECTIONS = {
  "pt-br/consumo-resina-epoxi-por-m2": [
    {
      title: "Porcelanato líquido: rendimento prático de 1 kg e 18 L",
      body: "No Brasil, o porcelanato líquido autonivelante trabalha normalmente entre 1,5 mm e 2,0 mm de espessura (cerca de 1,65 a 2,20 kg/m² a 1,10 kg/L). Nessa espessura, 1 kg cobre entre 0,45 m² e 0,60 m², enquanto um conjunto de 18 L rende cerca de 8 a 10 m² já com 10% de sobra."
    }
  ],
  "pt-br/preco-piso-epoxi-m2": [
    {
      title: "Porcelanato líquido preço m² vs pintura epóxi roletada",
      body: "Uma pintura epóxi roletada (0,25–0,5 mm) exige menos material por m² do que o porcelanato líquido autonivelante (2 mm). Sempre confira na proposta do aplicador qual espessura em mm está orçada antes de comparar preços por m²."
    }
  ]
};

function buildFooterNav(locale) {
  const ui = getUiLocale(locale);
  return FOOTER_CANONICAL_KEYS.map((key) => ({
    label: ui.footerLabels[key],
    slug: getLocalizedSlug(key, locale)
  }));
}

function localizedRelated(enPage, locale, selfSlug) {
  const keys = enPage?.related || [];
  const mapped = keys
    .filter((key) => Object.hasOwn(ROUTE_MAP, key))
    .map((key) => getLocalizedSlug(key, locale))
    .filter((slug) => slug && slug !== selfSlug);
  return [...new Set(mapped)].slice(0, 6);
}

function localizedNextStepLinks(enKey, locale) {
  const ui = getUiLocale(locale);
  const labelFor = (key) => {
    const home = HOME_LOCALES[locale];
    return home.itemNames[key] || ui.footerLabels[key] || key;
  };
  const pairs = {
    "epoxy-calculator": ["epoxy-coverage-calculator", "epoxy-mixing-ratio-guide"],
    "epoxy-coverage-calculator": ["epoxy-floor-coverage-calculator", "epoxy-flooring-cost-calculator"],
    "epoxy-floor-coverage-calculator": ["epoxy-flooring-cost-calculator", "garage-floor-epoxy-calculator"],
    "epoxy-flooring-cost-calculator": ["epoxy-floor-coverage-calculator", "garage-floor-epoxy-calculator"],
    "garage-floor-epoxy-calculator": ["epoxy-flake-calculator", "epoxy-floor-thickness"],
    "river-table-epoxy-calculator": ["deep-pour-vs-table-top-epoxy", "how-to-measure-a-river-table-for-epoxy"],
    "deep-pour-epoxy-calculator": ["epoxy-pour-depth-guide", "epoxy-kit-size-guide"],
    "table-top-epoxy-calculator": ["seal-coat-vs-flood-coat", "epoxy-mixing-ratio-guide"],
    "countertop-epoxy-calculator": ["epoxy-countertop-cost", "epoxy-mixing-ratio-guide"],
    "epoxy-seal-coat-calculator": ["seal-coat-vs-flood-coat", "epoxy-coverage-calculator"],
    "void-fill-epoxy-calculator": ["epoxy-mixing-ratio-guide", "deep-pour-vs-table-top-epoxy"],
    "resin-mold-calculator": ["epoxy-mixing-ratio-guide", "resin-art-pricing-calculator"],
    "resin-coaster-calculator": ["epoxy-mixing-ratio-guide", "resin-art-pricing-calculator"],
    "resin-dice-calculator": ["epoxy-mixing-ratio-guide", "resin-art-pricing-calculator"],
    "epoxy-flake-calculator": ["epoxy-floor-thickness", "garage-floor-epoxy-calculator"],
    "epoxy-cost-calculator": ["epoxy-kit-size-guide", "methodology"],
    "epoxy-unit-converter": ["epoxy-calculator", "epoxy-mixing-ratio-guide"],
    "resin-art-pricing-calculator": ["resin-mold-calculator", "resin-coaster-calculator"],
    "totalboat-epoxy-kit-calculator": ["epoxy-resin-calculators-by-brand", "epoxy-coverage-calculator"],
    "epoxy-mixing-ratio-guide": ["epoxy-calculator", "epoxy-unit-converter"],
    "epoxy-cost-per-square-foot": ["epoxy-flooring-cost-calculator", "epoxy-coverage-calculator"],
    "epoxy-floor-thickness": ["epoxy-coverage-chart", "epoxy-floor-coverage-calculator"],
    "basement-epoxy-floor-cost": ["epoxy-floor-pros-and-cons", "epoxy-floor-coverage-calculator"]
  };
  const targets = pairs[enKey] || ["deep-pour-vs-table-top-epoxy", "methodology"];
  return targets.map((key) => ({
    label: labelFor(key),
    slug: getLocalizedSlug(key, locale)
  }));
}

function cleanProtectedUi(existingUi, locale) {
  const base = getUiLocale(locale);
  return {
    ...base,
    ...existingUi,
    // Always enforce clean native UI strings without (EN) suffixes
    privacy: base.privacy,
    terms: base.terms,
    privacyModalPolicy: base.privacyModalPolicy,
    privacyModalDisclosure: base.privacyModalDisclosure,
    relatedHeading: base.relatedHeading,
    compareResinTypes: base.compareResinTypes,
    seeMethodology: base.seeMethodology,
    formReplacements: {
      ...base.formReplacements,
      ...(existingUi?.formReplacements || {})
    }
  };
}

// Product-specific figures link to the same references as the ratio library.
const productReferences = {
  "deep-pour-vs-table-top-epoxy": ["EcoPoxy FlowCast","TotalBoat TableTop"],
  "epoxy-pour-depth-guide": ["EcoPoxy FlowCast","TotalBoat Fathom"],
  "epoxy-coverage-chart": ["Sikafloor-151"],
  "epoxy-unit-converter": ["Sikafloor-151"],
  "deep-pour-epoxy-calculator": ["TotalBoat Fathom","EcoPoxy FlowCast"],
  "table-top-epoxy-calculator": ["TotalBoat TableTop","MAS Table Top Pro"],
  "totalboat-epoxy-kit-calculator": ["TotalBoat TableTop"],
  "epoxy-mixing-ratio-guide": ["TotalBoat Fathom"],
  "epoxy-seal-coat-calculator": ["TotalBoat TableTop"],
  "epoxy-floor-thickness": ["Sikafloor-263 SL N"]
};

export function buildFullLocalizedPages(existingLocal20, enPages) {
  const enBySlug = new Map(enPages.map((p) => [p.slug, p]));
  const existingBySlug = new Map(existingLocal20.map((p) => [p.slug, p]));
  const allLocalized = [];

  for (const locale of NON_EN_LOCALES) {
    const meta = LOCALE_META[locale];
    const ui = getUiLocale(locale);
    const footerNav = buildFooterNav(locale);
    const localePagesByKey = new Map();

    const baseLocaleFields = {
      locale,
      htmlLang: meta.htmlLang,
      languageName: meta.name,
      numberLocale: meta.numberLocale,
      currency: meta.currency,
      priceUnit: "liter",
      defaultUnit: "metric",
      localeRootSlug: meta.prefix,
      brandTagline: meta.brandTagline,
      footerNav,
      indexable: true,
      includeInSitemap: true,
      lastmod: LASTMOD,
      reviewedOn: LASTMOD
    };

    // 1. Localized Instant Home ("")
    const home = HOME_LOCALES[locale];
    const homePage = {
      ...baseLocaleFields,
      slug: meta.prefix,
      canonicalKey: "",
      isLocaleHome: true,
      pageType: "info",
      category: "info",
      quickCalculator: { calculatorType: "instant" },
      title: home.title,
      h1: home.h1,
      description: home.description,
      eyebrow: meta.name,
      intro: home.intro,
      primaryKeyword: home.primaryKeyword,
      supportingKeywords: home.supportingKeywords,
      searchAliases: home.searchAliases,
      sections: [],
      related: [],
      ui
    };
    localePagesByKey.set("", homePage);

    // 2. Dedicated 4-shape Volume Calculator ("epoxy-calculator")
    const oldRootVolume = existingBySlug.get(meta.prefix);
    if (!oldRootVolume) throw new Error(`Missing existing volume calculator for ${locale}`);
    const volumeSlug = getLocalizedSlug("epoxy-calculator", locale);
    const volSeo = VOLUME_SEO_META[locale];
    const volumePage = {
      ...oldRootVolume,
      ...baseLocaleFields,
      slug: volumeSlug,
      canonicalKey: "epoxy-calculator",
      title: volSeo.title,
      h1: volSeo.h1,
      primaryKeyword: volSeo.primaryKeyword,
      supportingKeywords: volSeo.supportingKeywords,
      searchAliases: volSeo.searchAliases,
      related: localizedRelated(enBySlug.get("epoxy-calculator"), locale, volumeSlug),
      nextStepLinks: localizedNextStepLinks("epoxy-calculator", locale),
      formDefaults: {
        length: 30,
        width: 20,
        depth: 0.8,
        diameter: 10,
        diameterSphere: 6,
        sideLength: 5,
        depthRound: 0.5,
        pricePerGallon: locale === "pt-BR" ? 85 : 28
      },
      ui: cleanProtectedUi(oldRootVolume.ui, locale)
    };
    delete volumePage.nav;
    localePagesByKey.set("epoxy-calculator", volumePage);

    // 3. Protected 3 core calculators (coverage, floor, price) — exact locked URLs & primary keywords
    for (const coreKey of [
      "epoxy-coverage-calculator",
      "epoxy-floor-coverage-calculator",
      "epoxy-flooring-cost-calculator"
    ]) {
      const coreSlug = getLocalizedSlug(coreKey, locale);
      const existing = existingBySlug.get(coreSlug);
      if (!existing) throw new Error(`Missing existing protected page: ${coreSlug}`);
      const seo = PROTECTED_SEARCH_META[coreSlug];
      const extraSections = PROTECTED_EXTRA_SECTIONS[coreSlug] || [];
      const corePage = {
        ...existing,
        ...baseLocaleFields,
        slug: coreSlug,
        canonicalKey: coreKey,
        primaryKeyword: seo.primaryKeyword,
        supportingKeywords: seo.supportingKeywords,
        searchAliases: seo.searchAliases,
        sections: [...(existing.sections || []), ...extraSections],
        related: localizedRelated(enBySlug.get(coreKey), locale, coreSlug),
        nextStepLinks: localizedNextStepLinks(coreKey, locale),
        ...(coreKey === "epoxy-coverage-calculator"
          ? {
              formDefaults: {
                length: 120,
                width: 60,
                diameter: 10,
                surfaceArea: 10,
                thickness: 1,
                pricePerGallon: locale === "pt-BR" ? 85 : 28,
                edgePct: 0
              }
            }
          : {}),
        ui: cleanProtectedUi(existing.ui, locale)
      };
      delete corePage.nav;
      localePagesByKey.set(coreKey, corePage);
    }

    // 4. 19 Specialized Calculators (including 4 guide-with-embedded-calculator pages)
    const calcMap = CALCULATORS_BY_LOCALE[locale];
    for (const [enKey, spec] of Object.entries(calcMap)) {
      const slug = getLocalizedSlug(enKey, locale);
      const isGuide = spec.pageType === "guide" || Boolean(spec.embeddedCalculator);
      const page = {
        ...baseLocaleFields,
        ...spec,
        slug,
        canonicalKey: enKey,
        pageType: isGuide ? "guide" : "calculator",
        category: isGuide ? "guide" : "calculator",
        eyebrow: isGuide ? ui.guides : ui.calculators,
        bullets: spec.bullets || [],
        howTo: spec.howTo || [],
        mistakes: spec.mistakes || [],
        checklist: spec.checklist || [],
        sections: spec.sections || [],
        faq: spec.faq || [],
        related: localizedRelated(enBySlug.get(enKey), locale, slug),
        nextStepLinks: localizedNextStepLinks(enKey, locale),
        compareLabel: ui.compareEyebrow,
        resultEyebrow: ui.resultEyebrow,
        note: spec.note || ui.fieldNote,
        ui
      };
      localePagesByKey.set(enKey, page);
    }

    // 5. 23 Guides, Hub & Info/Legal Pages
    const guideInfoMap = GUIDES_INFO_BY_LOCALE[locale];
    for (const [enKey, spec] of Object.entries(guideInfoMap)) {
      if (!Object.hasOwn(ROUTE_MAP, enKey)) continue;
      const slug = getLocalizedSlug(enKey, locale);
      const isGuide = spec.pageType === "guide";
      const page = {
        ...baseLocaleFields,
        ...spec,
        slug,
        canonicalKey: enKey,
        pageType: spec.pageType || "info",
        category: spec.category || (isGuide ? "guide" : "info"),
        eyebrow: isGuide ? ui.guides : ui.site,
        sections: spec.sections || [],
        faq: spec.faq || [],
        related: localizedRelated(enBySlug.get(enKey), locale, slug),
        ui
      };
      localePagesByKey.set(enKey, page);
    }

    // Populate the localized guides hub with all 19 localized guide cards (for renderLibrary)
    const guidesHub = localePagesByKey.get("guides");
    if (guidesHub && guidesHub.cardSummaries) {
      const cards = Object.entries(guidesHub.cardSummaries).map(([guideKey, summary]) => {
        const target = localePagesByKey.get(guideKey);
        if (!target) throw new Error(`Missing guide ${guideKey} in ${locale} guides hub`);
        return {
          slug: target.slug,
          title: target.h1,
          text: summary
        };
      });
      guidesHub.sections = [{ title: guidesHub.h1, cards }];
      delete guidesHub.cardSummaries;
    }

    // Verify 47/47 canonical completeness for this locale
    const expectedKeys = Object.keys(ROUTE_MAP);
    const missingKeys = expectedKeys.filter((k) => !localePagesByKey.has(k));
    if (missingKeys.length) {
      throw new Error(`Locale ${locale} missing canonical keys: ${missingKeys.join(", ")}`);
    }

    for (const key of expectedKeys) {
      const page = localePagesByKey.get(key);
      addGuideComparison(page,localePagesByKey);
      if (productReferences[key]) {
        const links = productReferences[key].map(label => {
          const reference = labels.find(item => item.product === label);
          if (!reference) throw new Error(`Missing product source: ${label}`);
          return {label, url: reference.url};
        });
        const [first, ...rest] = page.sections;
        page.sections = [{...first, links:[...(first.links || []), ...links]}, ...rest];
      }
      allLocalized.push(page);
    }
  }

  return allLocalized;
}

export function applyFullMultilingualAlternates(allPages) {
  return applyCanonicalAlternates(allPages);
}
