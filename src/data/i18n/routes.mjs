// Single source of truth for all 47 canonical pages across 6 locales:
// en (default), pt-BR, es, fr, de, it.
// Every slug honors protected GSC URLs and recaptures legacy garage/volume URLs.

export const SUPPORTED_LOCALES = ["en", "pt-BR", "es", "fr", "de", "it"];
export const NON_EN_LOCALES = ["pt-BR", "es", "fr", "de", "it"];

export const LOCALE_META = {
  en: {
    code: "en",
    prefix: "",
    htmlLang: "en",
    numberLocale: "en-US",
    currency: "USD",
    currencySymbol: "$",
    priceUnit: "gallon",
    defaultUnit: "imperial",
    languageLabel: "English",
    shortLabel: "EN",
    brandTagline: "Precision resin planning"
  },
  "pt-BR": {
    code: "pt-BR",
    prefix: "pt-br",
    htmlLang: "pt-BR",
    numberLocale: "pt-BR",
    currency: "BRL",
    currencySymbol: "R$",
    priceUnit: "liter",
    defaultUnit: "metric",
    languageLabel: "Português BR",
    shortLabel: "PT-BR",
    brandTagline: "Cálculo preciso de resina epóxi em m² e litros"
  },
  es: {
    code: "es",
    prefix: "es",
    htmlLang: "es",
    numberLocale: "es-ES",
    currency: "EUR",
    currencySymbol: "€",
    priceUnit: "liter",
    defaultUnit: "metric",
    languageLabel: "Español",
    shortLabel: "ES",
    brandTagline: "Cálculo preciso de resina epoxi en m² y litros"
  },
  fr: {
    code: "fr",
    prefix: "fr",
    htmlLang: "fr",
    numberLocale: "fr-FR",
    currency: "EUR",
    currencySymbol: "€",
    priceUnit: "liter",
    defaultUnit: "metric",
    languageLabel: "Français",
    shortLabel: "FR",
    brandTagline: "Calcul précis de résine époxy en m² et litres"
  },
  de: {
    code: "de",
    prefix: "de",
    htmlLang: "de",
    numberLocale: "de-DE",
    currency: "EUR",
    currencySymbol: "€",
    priceUnit: "liter",
    defaultUnit: "metric",
    languageLabel: "Deutsch",
    shortLabel: "DE",
    brandTagline: "Präzise Epoxidharz-Planung in m² und Litern"
  },
  it: {
    code: "it",
    prefix: "it",
    htmlLang: "it",
    numberLocale: "it-IT",
    currency: "EUR",
    currencySymbol: "€",
    priceUnit: "liter",
    defaultUnit: "metric",
    languageLabel: "Italiano",
    shortLabel: "IT",
    brandTagline: "Calcolo preciso di resina epossidica in m² e litri"
  }
};

// Map from canonical English slug ("" for home) to each locale's canonical slug.
export const ROUTE_MAP = {
  // --- Core Home & Protected Calculators ---
  "": {
    en: "",
    "pt-BR": "pt-br",
    es: "es",
    fr: "fr",
    de: "de",
    it: "it"
  },
  "epoxy-calculator": {
    en: "epoxy-calculator",
    "pt-BR": "pt-br/calculadora-volume-resina-epoxi",
    es: "es/calculadora-volumen-resina-epoxi",
    fr: "fr/calculateur-volume-resine-epoxy",
    de: "de/epoxidharz-volumen-rechner",
    it: "it/calcolatore-volume-resina-epossidica"
  },
  "epoxy-coverage-calculator": {
    en: "epoxy-coverage-calculator",
    "pt-BR": "pt-br/consumo-resina-epoxi-por-m2",
    es: "es/consumo-resina-epoxi-por-m2",
    fr: "fr/quantite-resine-epoxy-par-m2",
    de: "de/epoxidharz-verbrauch-pro-m2",
    it: "it/consumo-resina-epossidica-m2"
  },
  "epoxy-floor-coverage-calculator": {
    en: "epoxy-floor-coverage-calculator",
    "pt-BR": "pt-br/calculadora-piso-epoxi",
    es: "es/calculadora-suelo-epoxi",
    fr: "fr/calculateur-sol-epoxy",
    de: "de/epoxidboden-rechner",
    it: "it/calcolatore-pavimento-epossidico"
  },
  "epoxy-flooring-cost-calculator": {
    en: "epoxy-flooring-cost-calculator",
    "pt-BR": "pt-br/preco-piso-epoxi-m2",
    es: "es/precio-suelo-epoxi-m2",
    fr: "fr/prix-resine-epoxy-m2",
    de: "de/epoxidharz-kosten-pro-m2",
    it: "it/prezzo-pavimento-resina-epossidica-m2"
  },
  "garage-floor-epoxy-calculator": {
    en: "garage-floor-epoxy-calculator",
    "pt-BR": "pt-br/piso-epoxi-garagem-preco",
    es: "es/precio-epoxi-garaje",
    fr: "fr/prix-sol-garage-epoxy",
    de: "de/garagenboden-epoxidharz-kosten",
    it: "it/costo-pavimento-epossidico-garage"
  },

  // --- Project Calculators (Tables, Molds, Floors, Essentials, Costs) ---
  "river-table-epoxy-calculator": {
    en: "river-table-epoxy-calculator",
    "pt-BR": "pt-br/resina-epoxi-para-madeira",
    es: "es/resina-epoxi-mesa-madera",
    fr: "fr/table-bois-resine-epoxy",
    de: "de/rivertisch-epoxidharz-rechner",
    it: "it/tavolo-legno-resina-epossidica"
  },
  "deep-pour-epoxy-calculator": {
    en: "deep-pour-epoxy-calculator",
    "pt-BR": "pt-br/resina-epoxi-alta-espessura",
    es: "es/resina-epoxi-autonivelante",
    fr: "fr/resine-epoxy-forte-epaisseur",
    de: "de/epoxidharz-tiefenguss-rechner",
    it: "it/resina-epossidica-autolivellante"
  },
  "table-top-epoxy-calculator": {
    en: "table-top-epoxy-calculator",
    "pt-BR": "pt-br/mesa-de-resina-epoxi",
    es: "es/mesa-resina-epoxi",
    fr: "fr/resine-epoxy-table",
    de: "de/epoxidharz-tisch-rechner",
    it: "it/tavolo-resina-epossidica"
  },
  "totalboat-epoxy-kit-calculator": {
    en: "totalboat-epoxy-kit-calculator",
    "pt-BR": "pt-br/calculadora-kits-totalboat",
    es: "es/calculadora-kits-totalboat",
    fr: "fr/calculateur-kits-totalboat",
    de: "de/totalboat-epoxidharz-rechner",
    it: "it/calcolatore-kit-totalboat"
  },
  "countertop-epoxy-calculator": {
    en: "countertop-epoxy-calculator",
    "pt-BR": "pt-br/porcelanato-liquido-bancada-cozinha",
    es: "es/resina-epoxi-encimeras",
    fr: "fr/resine-epoxy-plan-de-travail",
    de: "de/epoxidharz-arbeitsplatte-rechner",
    it: "it/resina-top-cucina"
  },
  "epoxy-flake-calculator": {
    en: "epoxy-flake-calculator",
    "pt-BR": "pt-br/calculadora-flocos-piso-epoxi",
    es: "es/calculadora-escamas-suelo-epoxi",
    fr: "fr/calculateur-paillettes-sol-epoxy",
    de: "de/epoxidharz-farbchips-rechner",
    it: "it/calcolatore-scaglie-pavimento-resina"
  },
  "void-fill-epoxy-calculator": {
    en: "void-fill-epoxy-calculator",
    "pt-BR": "pt-br/preenchimento-fissuras-madeira-resina",
    es: "es/relleno-grietas-madera-resina-epoxi",
    fr: "fr/remplissage-fissures-bois-resine-epoxy",
    de: "de/epoxidharz-risse-holz-rechner",
    it: "it/riempimento-crepe-legno-resina-epossidica"
  },
  "epoxy-mixing-ratio-guide": {
    en: "epoxy-mixing-ratio-guide",
    "pt-BR": "pt-br/proporcao-resina-e-endurecedor",
    es: "es/proporcion-mezcla-resina-epoxi",
    fr: "fr/tableau-dosage-resine-epoxy",
    de: "de/epoxidharz-mischungsverhaeltnis",
    it: "it/dosaggio-resina-epossidica"
  },
  "epoxy-cost-calculator": {
    en: "epoxy-cost-calculator",
    "pt-BR": "pt-br/preco-resina-epoxi",
    es: "es/precio-resina-epoxi",
    fr: "fr/cout-resine-epoxy",
    de: "de/epoxidharz-preis-rechner",
    it: "it/prezzo-resina-epossidica"
  },
  "epoxy-unit-converter": {
    en: "epoxy-unit-converter",
    "pt-BR": "pt-br/densidade-resina-epoxi-kg-litros",
    es: "es/densidad-resina-epoxi-kg-litros",
    fr: "fr/densite-resine-epoxy-kg-litre",
    de: "de/epoxidharz-dichte-kg-liter",
    it: "it/densita-resina-epossidica-kg-litri"
  },
  "epoxy-seal-coat-calculator": {
    en: "epoxy-seal-coat-calculator",
    "pt-BR": "pt-br/calculadora-camada-selagem-epoxi",
    es: "es/calculadora-capa-sellado-epoxi",
    fr: "fr/calculateur-couche-scellement-epoxy",
    de: "de/epoxidharz-grundierung-verbrauch",
    it: "it/calcolatore-primer-resina-epossidica"
  },
  "resin-mold-calculator": {
    en: "resin-mold-calculator",
    "pt-BR": "pt-br/moldes-para-resina-epoxi",
    es: "es/moldes-resina-epoxi",
    fr: "fr/moule-resine-epoxy",
    de: "de/epoxidharz-silikonform-rechner",
    it: "it/stampi-resina-epossidica"
  },
  "resin-coaster-calculator": {
    en: "resin-coaster-calculator",
    "pt-BR": "pt-br/calculadora-porta-copos-resina",
    es: "es/calculadora-posavasos-resina",
    fr: "fr/calculateur-sous-verres-resine",
    de: "de/epoxidharz-untersetzer-rechner",
    it: "it/calcolatore-sottobicchieri-resina"
  },
  "resin-dice-calculator": {
    en: "resin-dice-calculator",
    "pt-BR": "pt-br/calculadora-dados-resina",
    es: "es/calculadora-dados-resina",
    fr: "fr/calculateur-des-resine",
    de: "de/epoxidharz-wuerfel-rechner",
    it: "it/calcolatore-dadi-resina"
  },
  "resin-art-pricing-calculator": {
    en: "resin-art-pricing-calculator",
    "pt-BR": "pt-br/calculadora-preco-artesanato-resina",
    es: "es/calculadora-precio-artesanias-resina",
    fr: "fr/calculateur-prix-creations-resine",
    de: "de/epoxidharz-kunst-preis-rechner",
    it: "it/calcolatore-prezzo-creazioni-resina"
  },
  "epoxy-cost-per-square-foot": {
    en: "epoxy-cost-per-square-foot",
    "pt-BR": "pt-br/custo-resina-epoxi-por-m2",
    es: "es/coste-resina-epoxi-por-m2",
    fr: "fr/cout-resine-epoxy-m2-table",
    de: "de/epoxidharz-kosten-pro-qm-tisch",
    it: "it/costo-resina-epossidica-al-mq"
  },
  "epoxy-floor-thickness": {
    en: "epoxy-floor-thickness",
    "pt-BR": "pt-br/espessura-piso-epoxi-porcelanato-liquido",
    es: "es/espesor-suelo-resina-epoxi",
    fr: "fr/epaisseur-resine-epoxy-sol",
    de: "de/epoxidharz-schichtdicke-boden",
    it: "it/spessore-pavimento-in-resina"
  },
  "epoxy-coverage-chart": {
    en: "epoxy-coverage-chart",
    "pt-BR": "pt-br/tabela-rendimento-resina-epoxi",
    es: "es/tabla-rendimiento-resina-epoxi",
    fr: "fr/tableau-consommation-resine-epoxy",
    de: "de/epoxidharz-verbrauch-tabelle",
    it: "it/tabella-consumo-resina-epossidica"
  },

  // --- Guides & Comparisons ---
  "how-to-measure-a-river-table-for-epoxy": {
    en: "how-to-measure-a-river-table-for-epoxy",
    "pt-BR": "pt-br/como-medir-mesa-resina-epoxi",
    es: "es/como-medir-mesa-resina-epoxi",
    fr: "fr/comment-mesurer-table-resine-epoxy",
    de: "de/rivertisch-richtig-ausmessen",
    it: "it/come-misurare-tavolo-resina-epossidica"
  },
  "deep-pour-vs-table-top-epoxy": {
    en: "deep-pour-vs-table-top-epoxy",
    "pt-BR": "pt-br/resina-baixa-viscosidade-vs-alta-espessura",
    es: "es/resina-colada-profunda-vs-revestimiento",
    fr: "fr/resine-coulee-profonde-vs-glacage",
    de: "de/tiefengussharz-vs-beschichtungsharz",
    it: "it/resina-colata-vs-rivestimento"
  },
  "epoxy-waste-factor-guide": {
    en: "epoxy-waste-factor-guide",
    "pt-BR": "pt-br/margem-sobra-resina-epoxi",
    es: "es/margen-desperdicio-resina-epoxi",
    fr: "fr/marge-perte-resine-epoxy",
    de: "de/epoxidharz-reserve-berechnen",
    it: "it/margine-scarto-resina-epossidica"
  },
  "polyaspartic-vs-epoxy": {
    en: "polyaspartic-vs-epoxy",
    "pt-BR": "pt-br/poliaspartico-vs-epoxi",
    es: "es/poliaspartico-vs-epoxi",
    fr: "fr/polyaspartique-vs-epoxy",
    de: "de/polyaspartic-vs-epoxidharz",
    it: "it/resina-poliaspartica-vs-epossidica"
  },
  "basement-epoxy-floor-cost": {
    en: "basement-epoxy-floor-cost",
    "pt-BR": "pt-br/piso-epoxi-area-interna-preco",
    es: "es/precio-suelo-epoxi-sotano",
    fr: "fr/prix-sol-epoxy-sous-sol",
    de: "de/kellerboden-epoxidharz-kosten",
    it: "it/costo-pavimento-resina-cantina"
  },
  "epoxy-floor-pros-and-cons": {
    en: "epoxy-floor-pros-and-cons",
    "pt-BR": "pt-br/porcelanato-liquido-vantagens-e-desvantagens",
    es: "es/suelo-resina-epoxi-ventajas-desventajas",
    fr: "fr/sol-resine-epoxy-avantages-inconvenients",
    de: "de/epoxidharz-boden-vor-und-nachteile",
    it: "it/pavimento-in-resina-pro-e-contro"
  },
  "how-to-epoxy-a-garage-floor": {
    en: "how-to-epoxy-a-garage-floor",
    "pt-BR": "pt-br/como-aplicar-porcelanato-liquido",
    es: "es/como-aplicar-resina-epoxi-suelos",
    fr: "fr/comment-appliquer-resine-epoxy-sol",
    de: "de/garagenboden-epoxidharz-anleitung",
    it: "it/posa-pavimento-in-resina"
  },
  "epoxy-resin-calculators-by-brand": {
    en: "epoxy-resin-calculators-by-brand",
    "pt-BR": "pt-br/rendimento-resina-epoxi-por-marca",
    es: "es/rendimiento-resina-epoxi-por-marca",
    fr: "fr/rendement-resine-epoxy-par-marque",
    de: "de/epoxidharz-verbrauch-nach-hersteller",
    it: "it/resa-resina-epossidica-per-marca"
  },
  "river-table-epoxy-cost": {
    en: "river-table-epoxy-cost",
    "pt-BR": "pt-br/quanto-custa-mesa-resina-epoxi",
    es: "es/precio-mesa-resina-epoxi",
    fr: "fr/prix-table-resine-epoxy",
    de: "de/rivertisch-epoxidharz-kosten",
    it: "it/costo-tavolo-resina-epossidica"
  },
  "epoxy-countertop-cost": {
    en: "epoxy-countertop-cost",
    "pt-BR": "pt-br/preco-bancada-resina-epoxi",
    es: "es/precio-encimera-resina-epoxi",
    fr: "fr/prix-plan-de-travail-resine-epoxy",
    de: "de/epoxidharz-arbeitsplatte-kosten",
    it: "it/costo-top-cucina-resina"
  },
  "epoxy-pour-depth-guide": {
    en: "epoxy-pour-depth-guide",
    "pt-BR": "pt-br/tempo-de-secagem-resina-epoxi",
    es: "es/cuanto-tarda-en-secar-resina-epoxi",
    fr: "fr/temps-de-sechage-resine-epoxy",
    de: "de/epoxidharz-giesshoehe-trocknungszeit",
    it: "it/tempi-asciugatura-spessore-resina-epossidica"
  },
  "seal-coat-vs-flood-coat": {
    en: "seal-coat-vs-flood-coat",
    "pt-BR": "pt-br/camada-selagem-vs-acabamento-epoxi",
    es: "es/capa-sellado-vs-capa-acabado-epoxi",
    fr: "fr/couche-scellement-vs-couche-finition-epoxy",
    de: "de/grundierung-vs-deckschicht-epoxidharz",
    it: "it/primer-vs-strato-finitura-resina"
  },
  "how-to-prevent-epoxy-leaks": {
    en: "how-to-prevent-epoxy-leaks",
    "pt-BR": "pt-br/como-evitar-vazamento-resina-epoxi",
    es: "es/como-evitar-fugas-resina-epoxi",
    fr: "fr/eviter-fuites-coffrage-resine-epoxy",
    de: "de/epoxidharz-schalung-abdichten",
    it: "it/evitare-perdite-stampo-resina-epossidica"
  },
  "how-to-calculate-epoxy-pour": {
    en: "how-to-calculate-epoxy-pour",
    "pt-BR": "pt-br/como-calcular-quantidade-resina-epoxi",
    es: "es/como-calcular-cantidad-resina-epoxi",
    fr: "fr/comment-calculer-quantite-resine-epoxy",
    de: "de/wie-viel-epoxidharz-berechnen",
    it: "it/come-calcolare-quantita-resina-epossidica"
  },
  "epoxy-kit-size-guide": {
    en: "epoxy-kit-size-guide",
    "pt-BR": "pt-br/kit-resina-epoxi-tamanhos",
    es: "es/kits-resina-epoxi",
    fr: "fr/kit-resine-epoxy",
    de: "de/epoxidharz-set-groessen",
    it: "it/kit-resina-epossidica"
  },

  // --- Hub, Info & Legal Pages ---
  guides: {
    en: "guides",
    "pt-BR": "pt-br/guias",
    es: "es/guias",
    fr: "fr/guides",
    de: "de/ratgeber",
    it: "it/guide"
  },
  faq: {
    en: "faq",
    "pt-BR": "pt-br/perguntas-frequentes",
    es: "es/preguntas-frecuentes",
    fr: "fr/faq",
    de: "de/faq",
    it: "it/faq"
  },
  methodology: {
    en: "methodology",
    "pt-BR": "pt-br/metodologia",
    es: "es/metodologia",
    fr: "fr/methodologie",
    de: "de/methodik",
    it: "it/metodologia"
  },
  about: {
    en: "about",
    "pt-BR": "pt-br/sobre",
    es: "es/acerca-de",
    fr: "fr/a-propos",
    de: "de/ueber-uns",
    it: "it/chi-siamo"
  },
  authors: {
    en: "authors",
    "pt-BR": "pt-br/autores",
    es: "es/autores",
    fr: "fr/auteurs",
    de: "de/autoren",
    it: "it/autori"
  },
  contact: {
    en: "contact",
    "pt-BR": "pt-br/contato",
    es: "es/contacto",
    fr: "fr/contact",
    de: "de/kontakt",
    it: "it/contatti"
  },
  privacy: {
    en: "privacy",
    "pt-BR": "pt-br/privacidade",
    es: "es/privacidad",
    fr: "fr/confidentialite",
    de: "de/datenschutz",
    it: "it/privacy"
  },
  terms: {
    en: "terms",
    "pt-BR": "pt-br/termos",
    es: "es/terminos",
    fr: "fr/conditions",
    de: "de/nutzungsbedingungen",
    it: "it/termini"
  }
};

// Reverse index: any slug (en or localized) -> canonical English key
const SLUG_TO_KEY = new Map();
for (const [key, map] of Object.entries(ROUTE_MAP)) {
  for (const slug of Object.values(map)) {
    SLUG_TO_KEY.set(slug, key);
  }
}

export function getCanonicalKey(slug = "") {
  return SLUG_TO_KEY.get(slug) ?? slug;
}

export function getLocalizedSlug(canonicalKey, locale = "en") {
  const entry = ROUTE_MAP[canonicalKey];
  if (!entry) return canonicalKey;
  return entry[locale] ?? entry.en;
}

export function detectLocaleFromPath(pathname = "/") {
  const clean = pathname.replace(/^\/+/, "").toLowerCase();
  if (clean === "pt-br" || clean.startsWith("pt-br/")) return "pt-BR";
  if (clean === "es" || clean.startsWith("es/")) return "es";
  if (clean === "fr" || clean.startsWith("fr/")) return "fr";
  if (clean === "de" || clean.startsWith("de/")) return "de";
  if (clean === "it" || clean.startsWith("it/")) return "it";
  return "en";
}

// Resolve a canonical English key to the best published target for the active locale.
// When publishedSlugs contains the localized slug, links stay 100% in-locale with zero EN badges.
export function resolveLocaleTarget(canonicalKey, locale = "en", publishedSlugs = null) {
  const key = getCanonicalKey(canonicalKey);
  if (!locale || locale === "en") {
    return { slug: key, isLocal: true, locale: "en" };
  }
  const localSlug = getLocalizedSlug(key, locale);
  if (localSlug !== key && (!publishedSlugs || publishedSlugs.has(localSlug))) {
    return { slug: localSlug, isLocal: true, locale };
  }
  return { slug: key, isLocal: false, locale: "en" };
}

// Build symmetric bidirectional hreflang alternates for all indexable pages grouped by canonicalKey.
export function applyCanonicalAlternates(pages) {
  const groups = new Map();
  for (const page of pages) {
    if (page.indexable === false) continue;
    const key = page.canonicalKey ?? getCanonicalKey(page.slug);
    const locale = page.locale || "en";
    if (!groups.has(key)) groups.set(key, {});
    groups.get(key)[locale] = page.slug;
  }
  for (const page of pages) {
    if (page.indexable === false) continue;
    const key = page.canonicalKey ?? getCanonicalKey(page.slug);
    const group = groups.get(key);
    if (!group || Object.keys(group).length < 2) continue;
    page.alternates = group.en == null ? { ...group } : { ...group, "x-default": group.en };
  }
  return pages;
}
