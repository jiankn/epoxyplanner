import { homeProjects } from "./projects.mjs";
import { HOME_LOCALES } from "../data/i18n/home-locales.mjs";
import { getLocalizedSlug } from "../data/i18n/routes.mjs";

export function instantHome(page, escapeHtml, chooser, languages) {
  const locale = page.locale || "en";
  const isEn = locale === "en";
  const c = HOME_LOCALES[locale];
  const metric = !isEn;
  const floorSlug = isEn ? "epoxy-floor-coverage-calculator" : getLocalizedSlug("epoxy-coverage-calculator", locale);
  const volumeSlug = isEn ? "epoxy-calculator" : getLocalizedSlug("epoxy-calculator", locale);
  const field = (name, label, value, unit) => `<label class="instant-number">${escapeHtml(label)}
    <span><input type="number" min="0" step="any" inputmode="decimal" name="${name}" value="${value}" required>
    <b>${escapeHtml(unit)}</b></span></label>`;

  const h1Html = isEn ? "Epoxy <span>Calculator</span>" : escapeHtml(c.h1Html).replace("&lt;span&gt;", "<span>").replace("&lt;/span&gt;", "</span>");
  const intro = isEn ? "Find out how much epoxy you need for floors, tables, and molds." : c.intro;
  const shapes = isEn ? { floor: "Garage floor", rectangle: "Rectangular pour", round: "Circular pour" } : c.shapes;
  const units = isEn ? { imperial: "US", metric: "Metric" } : c.units;
  const fields = isEn
    ? { length: "Length", width: "Width", depth: "Depth", diameter: "Diameter", coats: "Coats", coverageRate: "Coverage", wastePct: "Extra" }
    : c.fields;
  const coatsWord = isEn ? "coats" : c.coatsWord;
  const extraWord = isEn ? "extra" : c.extraWord;
  const defaultLength = metric ? 6 : 20;
  const defaultWidth = metric ? 6 : 20;
  const defaultDepth = metric ? 3 : 1.25;
  const defaultDiam = metric ? 60 : 24;
  const defaultDepthRound = metric ? 1.2 : 0.5;
  const defaultRate = metric ? 4 : 160;
  const defaultUnit = metric ? "metric" : "imperial";
  const lenUnit = metric ? "m" : "ft";
  const smallUnit = metric ? "cm" : "in";
  const rateUnit = metric ? "m²/L" : "ft²/gal";
  const [edit, close] = { en:["Edit","Close"], es:["Editar","Cerrar"], "pt-BR":["Editar","Fechar"],
    fr:["Modifier","Fermer"], de:["Ändern","Schließen"], it:["Modifica","Chiudi"] }[locale];

  return `<section class="section instant" id="calculator">
    <div class="calculator-shell">
      <div class="instant-intro">
        <h1>${h1Html}</h1>
        <p>${escapeHtml(intro)}</p>
      </div>
      <img class="slabs" width="1536" height="1024" fetchpriority="high" alt=""
        src="/assets/images/blue-resin-768.webp"
        srcset="/assets/images/blue-resin-480.webp 480w,
                /assets/images/blue-resin-768.webp 768w,
                /assets/images/blue-resin-1023.webp 1023w,
                /assets/images/blue-resin-1536.webp 1536w"
        sizes="(max-width: 502px) 75.6vw, (max-width: 800px) 380px, (max-width: 960px) 51.41vw, (max-width: 1311px) 55.44vw, 727px">
      <form class="calculator-root" data-calculator-type="instant" data-rate-basis="${metric ? "liter" : "gallon"}" data-locale="${escapeHtml(locale)}" data-number-locale="${escapeHtml(page.numberLocale || "en-US")}" data-currency="${escapeHtml(page.currency || "USD")}" data-price-unit="${escapeHtml(page.priceUnit || "gallon")}" data-coats-word="${escapeHtml(coatsWord)}" data-extra-word="${escapeHtml(extraWord)}" novalidate>
        <div class="instant-choice">
          <select name="shape" aria-label="${escapeHtml(isEn ? "Project" : c.projectAria)}">
            <option value="floor" selected>${escapeHtml(shapes.floor)}</option>
            <option value="rectangle">${escapeHtml(shapes.rectangle)}</option>
            <option value="round">${escapeHtml(shapes.round)}</option>
          </select>
          <select name="unit" aria-label="${escapeHtml(isEn ? "Measurement system" : c.unitAria)}">
            <option value="imperial"${defaultUnit === "imperial" ? " selected" : ""}>${escapeHtml(units.imperial)}</option>
            <option value="metric"${defaultUnit === "metric" ? " selected" : ""}>${escapeHtml(units.metric)}</option>
          </select>
        </div>
        <div class="instant-fields">
          ${field("length", fields.length, defaultLength, lenUnit)}${field("width", fields.width, defaultWidth, lenUnit)}
          ${field("depth", fields.depth, defaultDepth, smallUnit)}${field("diameter", fields.diameter, defaultDiam, smallUnit)}
          ${field("depthRound", fields.depth, defaultDepthRound, smallUnit)}
        </div>
        <details class="instant-settings">
          <summary data-edit="${edit}" data-close="${close}"><span data-assumptions>2 ${escapeHtml(coatsWord)} · ${defaultRate.toLocaleString(locale)} ${escapeHtml(rateUnit)} · 7% ${escapeHtml(extraWord)}</span></summary>
          <div class="instant-fields">
            ${field("coats", fields.coats, 2, "")}${field("coverageRate", fields.coverageRate, defaultRate, rateUnit)}${field("wastePct", fields.wastePct, 7, "%")}
          </div>
        </details>
        <p class="form-error" role="alert" data-form-error></p>
        <a class="button" data-full-volume-link data-floor-target="/${escapeHtml(floorSlug)}/" data-volume-target="/${escapeHtml(volumeSlug)}/" id="next-step" href="/${escapeHtml(floorSlug)}/${isEn ? "?sizePreset=20x20#calculator" : "#calculator"}">${escapeHtml(isEn ? "Calculate" : c.cta)} <span aria-hidden="true">→</span></a>
        <output class="instant-output" id="result-panel">${escapeHtml(isEn ? "Estimated amount" : c.estimatedAmount)} <strong data-result-primary>–</strong></output>
      </form>
    </div>
    <noscript><a href="/${escapeHtml(volumeSlug)}/">${escapeHtml(isEn ? "Volume formulas and examples" : c.noscriptLink)}</a></noscript>
  </section>${homeProjects(page, escapeHtml, chooser, languages)}`;
}
