import { projectDiagram } from "./project-diagrams.mjs";
import { HOME_LOCALES } from "../data/i18n/home-locales.mjs";
import { getLocalizedSlug } from "../data/i18n/routes.mjs";

export const projectGroups = [
  {
    name: "Floors", icon: "M2 11 21 2l19 9-19 9zM2 18l19 9 19-9M2 25l19 9 19-9",
    items: [
      ["Garage floor cost", "garage-floor-epoxy-calculator"],
      ["Floor coverage", "epoxy-floor-coverage-calculator"],
      ["Flakes & boxes", "epoxy-flake-calculator"],
      ["Multi-area budget", "epoxy-flooring-cost-calculator"],
      ["Basement cost", "basement-epoxy-floor-cost"],
      ["Floor thickness", "epoxy-floor-thickness"]
    ]
  },
  {
    name: "Tables", icon: "M2 10 26 2l14 6-24 9zM2 10v5l14 7 24-9V8M6 17 5 30M17 22l1 13M36 15l1 13M16 17v5",
    items: [
      ["River table", "river-table-epoxy-calculator"],
      ["Tabletop coating", "table-top-epoxy-calculator"],
      ["Countertops", "countertop-epoxy-calculator"],
      ["Deep pour", "deep-pour-epoxy-calculator"],
      ["Seal coat", "epoxy-seal-coat-calculator"],
      ["Void fill", "void-fill-epoxy-calculator"]
    ]
  },
  {
    name: "Molds", icon: "M21 1 38 9v17l-17 9-17-9V9zM4 9l17 9 17-9M21 18v17M13 5l16 9v7",
    items: [
      ["Mold volume", "resin-mold-calculator"],
      ["Coaster sets", "resin-coaster-calculator"],
      ["Resin dice", "resin-dice-calculator"],
      ["Jewelry", "resin-mold-calculator", "?moldPreset=jewelry#calculator"],
      ["Cylinders", "epoxy-calculator", "?shape=round#calculator"],
      ["Resin art pricing", "resin-art-pricing-calculator"]
    ]
  },
  {
    name: "Essentials", icon: "M6 7 31 7l-3 27H11L8 12ZM31 7h3a5 5 0 0 1 5 5v2q0 7-9 8M11 15h18M16 20h-5m5 5h-4m4 5h-4",
    items: [
      ["Resin volume", "epoxy-calculator"],
      ["Surface coverage", "epoxy-coverage-calculator"],
      ["Mixing ratio", "epoxy-mixing-ratio-guide"],
      ["Resin cost", "epoxy-cost-calculator"],
      ["Unit converter", "epoxy-unit-converter"],
      ["TotalBoat kits", "totalboat-epoxy-kit-calculator"]
    ]
  }
];

const guides = [
  ["How much epoxy do I need?", "epoxy-calculator", "#calculator"],
  ["Epoxy floor thickness", "epoxy-floor-thickness"],
  ["How much epoxy for a river table?", "river-table-epoxy-calculator"],
  ["Mixing Part A and Part B", "epoxy-mixing-ratio-guide"],
  ["How much extra resin should I buy?", "epoxy-waste-factor-guide"],
  ["How to measure a river table", "how-to-measure-a-river-table-for-epoxy"],
  ["Choosing the right kit size", "epoxy-kit-size-guide"],
  ["Deep pour vs. tabletop epoxy", "deep-pour-vs-table-top-epoxy"],
  ["Thickness and coverage chart", "epoxy-coverage-chart"],
  ["Seal coat vs. flood coat", "seal-coat-vs-flood-coat"],
  ["Compare kit sizes by brand", "epoxy-resin-calculators-by-brand"],
  ["Polyaspartic vs. epoxy", "polyaspartic-vs-epoxy"]
];

const arrow = '<svg class="home-arrow" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>';


export function homeProjects(page, escape, chooser, languages) {
  const locale = page.locale || "en";
  const link = ([name, slug, suffix = ""]) =>
    `<a href="/${escape(slug)}/${escape(suffix)}">${escape(name)}${arrow}</a>`;
  if (locale !== "en") {
    const c = HOME_LOCALES[locale];
    const locSlug = (key) => getLocalizedSlug(key, locale);
    return `<nav aria-label="${escape(c.shelfAria)}" class="tool-shelf">
      ${projectGroups.map(({ name, icon, items }) => `<div>
        <h2><svg width="40" height="36" viewBox="0 0 42 36" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9" aria-hidden="true"><path d="${icon}"/></svg>${escape(c.groupNames[name] || name)}</h2>
        ${items.map(([itemName, enSlug, preset = ""]) => {
          const label = c.itemNames[preset ? itemName : enSlug] || itemName;
          return link([label, locSlug(enSlug), preset]);
        }).join("")}
      </div>`).join("")}
    </nav>
    ${chooser}
    <section class="home-examples" id="examples">
      <div class="home-section-head">
        <h2>${escape(c.examplesHeading)}</h2>
        <p>${escape(c.examplesSub)}</p>
      </div>
      <div class="example-grid">
        ${c.cases.map(item => `<article>
          <figure>${projectDiagram(item.id)}<figcaption>${escape(item.dimension)}</figcaption></figure>
          <h3>${escape(item.title)}</h3>
          <strong>${escape(item.result)}</strong>
          <p>${escape(item.inputs)} ${escape(item.detail)}</p>
          <div>${item.links.map(([label, enSlug, example = ["segmented","kitchen"].includes(item.id) ? item.id : ""]) => {
            const target = item.id === "mold" ? "resin-coaster-calculator" : enSlug;
            return link([label, locSlug(target), (example ? "?example="+example : "")+"#calculator"]);
          }).join("")}</div>
        </article>`).join("")}
      </div>
    </section>
    <section class="home-reading">
      <div class="home-section-head"><h2>${escape(c.guidesHeading)}</h2>${link([c.allGuides, locSlug("guides")])}</div>
      <div class="reading-list">${c.guides.map(([title, enSlug, summary]) =>
        `<a href="/${escape(locSlug(enSlug))}/"><span>${escape(title)}<small>${escape(summary)}</small></span>${arrow}</a>`
      ).join("")}</div>
    </section>
    <section class="home-formula">
      <div><h2>${escape(c.formulaHeading)}</h2>
        <p>${escape(c.formulaP1)}</p>
        <p>${escape(c.formulaP2)}</p>
        <div>${c.formulaLinks.map(([label, enSlug]) => link([label, locSlug(enSlug)])).join("")}</div>
      </div>
      <div class="formula-example"><span>${escape(c.formulaCaption)}</span>
        <p>${escape(c.formulaLine1)}</p>
        <p>${escape(c.formulaLine2)} <strong>${escape(c.formulaResult)}</strong></p>
      </div>
    </section>
    ${languages.length ? `<nav class="regional-tools" aria-label="${escape(c.regionalAria)}">
      <strong>${escape(c.regionalHeading)}</strong>
      ${languages.map(p => `<a href="/${escape(p.slug)}/" lang="${escape(p.locale)}"><span>${escape(p.h1)}<small>${escape(p.description)}</small></span></a>`).join("")}
    </nav>` : ""}`;
  }

  const { cases, floorExample, sections } = page;
  const { area, coats, rate, extra, raw } = floorExample;
  const decisions = sections.find(s => s.title === "Popular decisions people make before buying epoxy");
  const summaries = new Map(decisions.cards.map(c => [c.slug, c.text]));
  summaries.set("epoxy-calculator", "Calculate mixed volume, allowance and kit count for a pour.");
  summaries.set("epoxy-resin-calculators-by-brand", "Compare published kit sizes and pour limits by product.");
  return `<nav aria-label="Project calculators" class="tool-shelf">
    ${projectGroups.map(({ name, icon, items }) => `<div>
      <h2><svg width="40" height="36" viewBox="0 0 42 36" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9" aria-hidden="true"><path d="${icon}"/></svg>${name}</h2>
      ${items.map(link).join("")}
    </div>`).join("")}
  </nav>
  ${chooser}
  <section class="home-examples" id="examples">
    <div class="home-section-head">
      <h2>Project examples</h2>
      <p>Load an example to change its measurements and prices.</p>
    </div>
    <div class="example-grid">
      ${cases.map(c => `<article>
        <figure>${projectDiagram(c.id)}<figcaption>${escape(c.dimension)}</figcaption></figure>
        <h3>${escape(c.title)}</h3>
        <strong>${escape(c.result)}</strong>
        <p>${escape(c.inputs)} ${escape(c.detail)}</p>
        <div>${c.links.map(([name, slug]) => link([name, slug, `?example=${c.id}#calculator`])).join("")}</div>
      </article>`).join("")}
    </div>
  </section>
  <section class="home-reading">
    <div class="home-section-head"><h2>Planning guides</h2>${link(["All guides", "guides"])}</div>
    <div class="reading-list">${guides.map(([name, slug, suffix = ""]) =>
      `<a href="/${escape(slug)}/${escape(suffix)}"><span>${escape(name)}<small>${escape(summaries.get(slug))}</small></span>${arrow}</a>`
    ).join("")}</div>
  </section>
  <section class="home-formula">
    <div><h2>How we calculate coverage</h2>
      <p>Multiply the floor area by the number of coats, then divide by the coverage on your kit. Add the waste allowance before rounding up to whole kits.</p>
      <p>For a rectangular pour, multiply length by width and depth. For a cylinder, multiply π by the radius squared and the depth. Use the same units throughout. One liter fills 1,000 cm³.</p>
      <div>${link(["Calculate in cm", "epoxy-calculator", "?unit=metric#calculator"])}${link(["Methodology", "methodology"])}${link(["Authors", "authors"])}${link(["FAQ", "faq"])}</div>
    </div>
    <div class="formula-example"><span>For the ${escape(cases[0].dimension)} garage</span>
      <p>${area} ft² × ${coats} coats ÷ ${rate} ft²/gal</p>
      <p>${raw} gal + ${extra}% extra = <strong>${escape(cases[0].result)}</strong></p>
    </div>
  </section>
  <nav class="regional-tools" aria-label="Coverage calculators by language">
    <strong>Coverage per m²</strong>
    ${languages.map(p => `<a href="/${escape(p.slug)}/" lang="${escape(p.locale)}"><span>${escape(p.h1)}<small>${escape(p.description)}</small></span></a>`).join("")}
  </nav>`;
}
