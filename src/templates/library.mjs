import { projectDiagram } from "./project-diagrams.mjs";
import { getCanonicalKey, getLocalizedSlug } from "../data/i18n/routes.mjs";

const diagrams = {
  "local-price": "garage", "local-floor": "garage-basement", "floor-cost": "garage", "floor-budget": "garage-basement", "garage-floor": "garage-basement",
  "film-thickness": "garage-basement", flake: "garage", "mix-ratio": "ratio",
  river: "segmented", countertop: "kitchen", mold: "mold", coaster: "mold", dice: "mold",
  pricing: "boxes", cost: "boxes", "totalboat-kits": "boxes", converter: "ratio",
  "deep-pour": "garage-basement", "area-cost": "kitchen", coating: "volume"
};

export function pageArt(page) {
  const type = page.calculatorType || page.embeddedCalculator?.calculatorType;
  const key = page.canonicalKey ?? getCanonicalKey(page.slug || "");
  let id = diagrams[type] || "volume";
  if (page.pageType === "info") id = key === "contact" ? "mail" : "book";
  else if (!type) {
    if (/river-table|epoxy-leaks/.test(key)) id = "segmented";
    else if (/countertop/.test(key)) id = "kitchen";
    else if (/kit|brand/.test(key)) id = "boxes";
    else if (/floor|polyaspartic/.test(key)) id = "garage";
    else if (/coat|depth/.test(key)) id = "garage-basement";
  }
  return projectDiagram(id, "hero");
}

const featured = [
  ["how-to-epoxy-a-garage-floor", "garage", {
    en: "Coat a garage floor",
    "pt-BR": "Como aplicar porcelanato líquido",
    es: "Aplicar resina en suelos",
    fr: "Appliquer une résine au sol",
    de: "Garagenboden beschichten",
    it: "Posare un pavimento in resina"
  }],
  ["how-to-measure-a-river-table-for-epoxy", "segmented", {
    en: "Measure a river table",
    "pt-BR": "Medir mesa de resina",
    es: "Medir una mesa de resina",
    fr: "Mesurer une table en résine",
    de: "Rivertisch richtig ausmessen",
    it: "Misurare un tavolo in resina"
  }],
  ["epoxy-mixing-ratio-guide", "ratio", {
    en: "Split a resin batch",
    "pt-BR": "Proporção resina e endurecedor",
    es: "Proporción de mezcla A y B",
    fr: "Dosage résine A et B",
    de: "Harz & Härter richtig mischen",
    it: "Dosaggio resina e catalizzatore"
  }],
  ["epoxy-resin-calculators-by-brand", "boxes", {
    en: "Compare epoxy kits",
    "pt-BR": "Rendimento por marca",
    es: "Comparar kits por marca",
    fr: "Comparer les kits par marque",
    de: "Gebindegrößen vergleichen",
    it: "Confronta i kit per marca"
  }]
];

const topicTitles = {
  floors: { en: "Floors & finishes", "pt-BR": "Pisos e acabamentos", es: "Suelos y acabados", fr: "Sols et finitions", de: "Böden & Beschichtungen", it: "Pavimenti e finiture" },
  quantities: { en: "Quantities & coverage", "pt-BR": "Quantidades e rendimento", es: "Cantidades y rendimiento", fr: "Quantités et rendement", de: "Mengen & Verbrauch", it: "Quantità e consumo" },
  tables: { en: "Tables & casting", "pt-BR": "Mesas e alta espessura", es: "Mesas y coladas", fr: "Tables et coulées", de: "Tische & Gießharz", it: "Tavoli e colate" },
  featuredAria: { en: "Featured guides", "pt-BR": "Guias em destaque", es: "Guías destacadas", fr: "Guides principaux", de: "Empfohlene Ratgeber", it: "Guide in evidenza" }
};

const topics = [
  ["floors", [
    "polyaspartic-vs-epoxy", "epoxy-floor-pros-and-cons", "basement-epoxy-floor-cost",
    "epoxy-floor-thickness", "seal-coat-vs-flood-coat"
  ]],
  ["quantities", [
    "epoxy-coverage-chart", "how-to-calculate-epoxy-pour", "epoxy-waste-factor-guide",
    "epoxy-kit-size-guide", "epoxy-cost-per-square-foot"
  ]],
  ["tables", [
    "deep-pour-vs-table-top-epoxy", "epoxy-pour-depth-guide", "how-to-prevent-epoxy-leaks",
    "river-table-epoxy-cost", "epoxy-countertop-cost"
  ]]
];

export function renderLibrary(page, escape) {
  const locale = page.locale || "en";
  const cards = new Map(page.sections.flatMap(section => section.cards).map(card => [card.slug, card]));
  const slugFor = (enKey) => (locale === "en" ? enKey : getLocalizedSlug(enKey, locale));
  const item = (enKey, title, art = "") => {
    const slug = slugFor(enKey);
    const card = cards.get(slug) || cards.get(enKey);
    if (!card) throw new Error("Missing guide: " + slug);
    cards.delete(card.slug);
    return `<a href="/${card.slug}/">${art}<span>${escape(title || card.title)}</span>
      <p>${escape(card.text)}</p></a>`;
  };
  const highlights = featured.map(([enKey, drawing, labels]) => item(enKey, labels[locale] || labels.en, projectDiagram(drawing))).join("");
  const directory = topics.map(([topicKey, keys]) => `<section>
    <h2>${escape(topicTitles[topicKey][locale] || topicTitles[topicKey].en)}</h2>${keys.map(k => item(k)).join("")}
  </section>`).join("");
  return `<nav class="guide-highlights" aria-label="${escape(topicTitles.featuredAria[locale] || topicTitles.featuredAria.en)}">${highlights}</nav>
    <div class="guide-topics">${directory}</div>
    ${cards.size ? `<div class="reading-list">${[...cards.keys()].map(slug => item(slug)).join("")}</div>` : ""}`;
}
