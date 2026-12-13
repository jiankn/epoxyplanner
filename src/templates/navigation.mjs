import { markets, families } from "../data/local-projects.mjs";
import { resolveLocaleTarget } from "../data/i18n/routes.mjs";
import { projectGroups } from "./projects.mjs";

// Share project links and presets with the home directory. Separate pricing
// from measurements here so each dropdown stays short enough for a phone.
const costTools = new Set(["epoxy-cost-calculator", "totalboat-epoxy-kit-calculator", "resin-art-pricing-calculator"]);
const categories = projectGroups.map(group => ({
  ...group,
  items: group.items.filter(([, slug]) => !costTools.has(slug))
}));
const bySlug = new Map(projectGroups.flatMap(group => group.items).filter(([, , preset]) => !preset).map(item => [item[1], item]));
categories.push({
  name: "Costs",
  icon: "M6 2h30v32H6zM12 8h18v6H12zM12 21h3m5 0h2m5 0h3M12 27h3m5 0h2m5 0h3",
  items: [
    bySlug.get("epoxy-cost-calculator"),
    ["Cost per square foot", "epoxy-cost-per-square-foot"],
    bySlug.get("resin-art-pricing-calculator"),
    bySlug.get("totalboat-epoxy-kit-calculator")
  ]
});
const book = "M21 9C15 5 8 4 2 5v24c7-1 14 0 19 4 5-4 12-5 19-4V5c-6-1-13 0-19 4v24";

// English, Brazilian Portuguese, Spanish, French, German, Italian.
const labels = {
  Floors: ["Floors", "Pisos", "Pisos", "Sols", "Böden", "Pavimenti"],
  Tables: ["Tables", "Mesas", "Mesas", "Tables", "Tische", "Tavoli"],
  Molds: ["Molds", "Moldes", "Moldes", "Moules", "Formen", "Stampi"],
  Essentials: ["Volume & mix", "Volume e mistura", "Volumen y mezcla", "Volume et dosage", "Volumen und Mischung", "Volume e miscela"],
  Costs: ["Costs & kits", "Custos e kits", "Costos y kits", "Prix et kits", "Kosten und Sets", "Costi e kit"]
};
const translations = {
  "garage-floor-epoxy-calculator": ["Custo do piso de garagem", "Costo del piso de garaje", "Coût du sol de garage", "Kosten Garagenboden", "Costo garage"],
  "epoxy-floor-coverage-calculator": ["Rendimento para pisos", "Cobertura de pisos", "Rendement au sol", "Reichweite Boden", "Resa sul pavimento"],
  "epoxy-flake-calculator": ["Flocos e caixas", "Escamas y cajas", "Paillettes et boîtes", "Farbchips und Pakete", "Scaglie e confezioni"],
  "epoxy-flooring-cost-calculator": ["Orçamento por área", "Presupuesto por zona", "Budget par zone", "Flächenbudget", "Budget per zone"],
  "basement-epoxy-floor-cost": ["Custo de área interna", "Costo del piso de sótano", "Coût du sous-sol", "Kellerboden-Kosten", "Costo cantina"],
  "epoxy-floor-thickness": ["Espessura do piso", "Espesor del piso", "Épaisseur du sol", "Schichtdicke Boden", "Spessore pavimento"],
  "river-table-epoxy-calculator": ["Mesa de madeira", "Mesa de madera", "Table bois et résine", "Rivertisch", "Tavolo legno e resina"],
  "table-top-epoxy-calculator": ["Mesa de resina epóxi", "Mesa de resina epoxi", "Revêtement de table", "Epoxidharz-Tisch", "Tavolo in resina"],
  "countertop-epoxy-calculator": ["Bancadas de cozinha", "Encimeras", "Plans de travail", "Arbeitsplatten", "Top cucina"],
  "deep-pour-epoxy-calculator": ["Alta espessura", "Autonivelante / alto espesor", "Forte épaisseur", "Tiefenguss", "Autolivellante / colata"],
  "epoxy-seal-coat-calculator": ["Camada de selagem", "Capa de sellado", "Couche de scellement", "Grundierung", "Primer e sigillatura"],
  "void-fill-epoxy-calculator": ["Preenchimento de fissuras", "Relleno de grietas", "Remplissage de fissures", "Holzrisse füllen", "Riempire crepe"],
  "resin-mold-calculator": ["Volume do molde", "Volumen del molde", "Volume du moule", "Silikonformen", "Stampi in silicone"],
  "resin-coaster-calculator": ["Porta-copos", "Posavasos", "Sous-verres", "Untersetzer", "Sottobicchieri"],
  "resin-dice-calculator": ["Dados de resina", "Dados de resina", "Dés en résine", "Spielwürfel", "Dadi in resina"],
  Jewelry: ["Joias", "Joyería", "Bijoux", "Schmuck", "Gioielli"],
  Cylinders: ["Cilindros", "Cilindros", "Cylindres", "Zylinder", "Cilindri"],
  "epoxy-calculator": ["Volume de resina", "Volumen de resina", "Volume de résine", "Harzvolumen", "Volume di resina"],
  "epoxy-coverage-calculator": ["Consumo por m²", "Consumo por m²", "Quantité par m²", "Verbrauch pro m²", "Consumo al m²"],
  "epoxy-mixing-ratio-guide": ["Proporção A e B", "Proporción de mezcla", "Tableau de dosage", "Mischungsverhältnis", "Dosaggio A+B"],
  "epoxy-unit-converter": ["Densidade kg / L", "Densidad kg / L", "Densité kg / L", "Dichte kg / L", "Densità kg / L"],
  "epoxy-cost-calculator": ["Preço da resina", "Precio de la resina", "Coût de la résine", "Harzkosten", "Prezzo resina"],
  "epoxy-cost-per-square-foot": ["Custo por m²", "Coste por m²", "Coût au m²", "Kosten pro m²", "Costo al mq"],
  "resin-art-pricing-calculator": ["Preço de artesanato", "Precio de piezas", "Prix des créations", "Kunstwerke kalkulieren", "Prezzo creazioni"],
  "totalboat-epoxy-kit-calculator": ["Kits TotalBoat", "Kits TotalBoat", "Kits TotalBoat", "TotalBoat-Sets", "Kit TotalBoat"]
};

function categoryLabel(name, language, escape) {
  const title = labels[name][language];
  // Use the shorter translated label on narrow tablets.
  if (!language || !["Essentials", "Costs"].includes(name)) return escape(title);
  const [first, ...rest] = title.split(" ");
  return `${escape(first)}<span class="nav-wide"> ${escape(rest.join(" "))}</span>`;
}

function icon(path) {
  return `<svg width="24" height="22" viewBox="0 0 42 36" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
}

export function renderNavigation(page, escape, publishedSlugs = null) {
  const lang = ["pt-BR", "es", "fr", "de", "it"].indexOf(page.locale);
  const localized = lang >= 0;
  const available = kind => !page.localFamilies || page.localFamilies.includes(kind);

  function resolveItem(slug) {
    if (!localized) return { target: slug, isLocal: true, legacyFamily: null };
    // Check full 5-language route registry first when publishedSlugs is provided.
    if (publishedSlugs) {
      const resolved = resolveLocaleTarget(slug, page.locale, publishedSlugs);
      if (resolved.isLocal) return { target: resolved.slug, isLocal: true, legacyFamily: null };
    }
    // Backward-compatible fallback for legacy 4-family market pages (e.g. /pt-br/ -> epoxy-calculator).
    const family = Object.keys(families).find(kind => families[kind] === slug);
    const market = markets[page.locale];
    const local = family && available(family) && market?.[family];
    if (local && (!publishedSlugs || publishedSlugs.has(local))) {
      return { target: local, isLocal: true, legacyFamily: family };
    }
    return { target: slug, isLocal: false, legacyFamily: null };
  }

  function menuItems({ name, items }) {
    if (!localized) return items;
    // Keep the English directories intact. Translated pricing belongs under Costs.
    const list = items.filter(([, slug]) => slug !== families.price);
    if (name === "Costs") list.unshift(bySlug.get(families.price));
    const native = ([, slug]) => resolveItem(slug).isLocal;
    return [...list.filter(native), ...list.filter(item => !native(item))];
  }

  function link([name, slug, preset = ""], drawing = "") {
    const { target, isLocal, legacyFamily } = resolveItem(slug);
    const market = markets[page.locale];
    const label = legacyFamily && !preset
      ? market[legacyFamily + "Name"]
      : localized
        ? translations[preset ? name : slug]?.[lang] || name
        : name;
    const current = page.slug === target && !preset;
    const english = localized && !isLocal;
    return `<a href="/${escape(target)}/${escape(preset)}"${current ? ' aria-current="page"' : ""}${english ? ' hreflang="en"' : ""}>${drawing}${escape(label)}${english ? "<small>EN</small>" : ""}</a>`;
  }

  return `<nav class="site-nav" id="site-nav" aria-label="${escape(page.ui?.menu || "Main")}" data-nav>
    ${categories.map(({ name, icon: path, items }) => `<details class="nav-more" name="tool-groups">
      <summary>${icon(path)}<span>${categoryLabel(name, lang + 1, escape)}</span></summary>
      <div class="nav-more__menu">${menuItems({ name, items }).map(item => link(item)).join("")}</div>
    </details>`).join("")}
    ${link([page.ui?.guides || "Guides", "guides"], icon(book))}
  </nav>`;
}
