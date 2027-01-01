import { pvuvScript } from "./analytics.mjs";
import { clarityCopy } from "../data/clarity.mjs";
import { toolText } from "../assets/tool-text.js";
import { stockText, floorText, priceText } from "../assets/project-math.js";
import { renderNavigation } from "./navigation.mjs";
import { renderCheck, densityChoices } from "./checks.mjs";
import { renderGuideSheet } from "./guide-sheet.mjs";
import { pageArt, renderLibrary } from "./library.mjs";
import { instantHome } from "./instant.mjs";
import { plannerText } from "../assets/planner-text.js";
import { TOTALBOAT_TABLETOP_KITS } from "../assets/totalboat-tabletop-kits.js";
import { POUR_PRODUCTS } from "../assets/pour-products.js";
import { MIX_RATIO_UNITS } from "../assets/calculator.js";
import { renderMeasurement } from "./measurement.mjs";
import { siteSearchCopy } from "../assets/site-search.js";
import { resolveLocaleTarget, getLocalizedSlug, LOCALE_META } from "../data/i18n/routes.mjs";
import { getUiLocale } from "../data/i18n/ui-locales.mjs";

const FORM_TEMPLATES = {
  general: ({ page }) => `
    <div class="field-grid field-grid--two input-settings">
      ${unitToggle(page)}
      ${shapeSelect(
        "Shape",
        "shape",
        page.compactEstimate
          ? [
              ["rectangle", "Rectangle"],
              ["round", "Round"]
            ]
          : [
              ["rectangle", "Rectangle"],
              ["round", "Round / Cylinder"],
              ["sphere", "Sphere"],
              ["cube", "Cube"]
            ]
      )}
    </div>
    <div class="field-grid field-grid--three" data-group="rectangle">
      ${numberField("Length", "length", "48", "0.1")}
      ${numberField("Width", "width", "18", "0.1")}
      ${numberField("Depth", "depth", "1.25", "0.01")}
    </div>
    <div class="field-grid field-grid--two is-hidden" data-group="round">
      ${numberField("Diameter", "diameter", "24", "0.1")}
      ${numberField("Depth / height", "depthRound", "0.5", "0.01")}
    </div>
    ${page.compactEstimate ? "" : `
    <div class="field-grid field-grid--one is-hidden" data-group="sphere">
      ${numberField("Diameter", "diameterSphere", "4", "0.1")}
    </div>
    <div class="field-grid field-grid--one is-hidden" data-group="cube">
      ${numberField("Side length", "sideLength", "4", "0.1")}
    </div>`}
    <div class="field-grid field-grid--two">${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}${page.compactEstimate ? "" : priceField(page)}</div>
  `,
  coverage: ({ page }) => coatingForm(page),
  coating: ({ page }) => coatingForm(page),
  "local-price": ({ page }) => localPriceForm(page),
  "local-floor": ({ page }) => localFloorForm(page),
  countertop: ({ page }) => coatingForm(page),
  "area-cost": ({ page }) => coatingForm(page, true),
  "seal-coat": ({ page }) => coatingForm(page, false, true),
  volume: ({ page }) => `
    <div class="field-grid field-grid--three">
      ${unitToggle(page)}
      ${shapeSelect("Shape", "shape", [
        ["rectangle", "Rectangle"],
        ["round", "Round"]
      ])}
      ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
    </div>
    <div class="field-grid field-grid--three" data-group="rectangle">
      ${numberField("Length", "length", "30", "0.1")}
      ${numberField("Width", "width", "12", "0.1")}
      ${numberField("Depth", "depth", "2", "0.01")}
    </div>
    <div class="field-grid field-grid--two is-hidden" data-group="round">
      ${numberField("Diameter", "diameter", "18", "0.1")}
      ${numberField("Depth", "depthRound", "1.25", "0.01")}
    </div>
    ${priceField(page)}
  `,
  river: ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${shapeSelect("Mode", "riverMode", [
        ["quick", "Quick"],
        ["segment", "Segment"]
      ])}
      ${numberField("Waste buffer (%)", "wastePct", "12", "0.1")}
      ${numberField("Price / gallon", "pricePerGallon", "95", "0.01")}
    </div>
    <div class="field-grid field-grid--three">
      ${numberField("Length", "length", "72", "0.1")}
      ${numberField("Target depth", "depth", "1.5", "0.01")}
      ${numberField("Average width", "avgWidth", "6", "0.1")}
    </div>
    <div class="field-grid field-grid--two checkbox-row">
      ${checkboxField("Add seepage buffer", "includeSeepage", page.defaultUnit !== "metric")}
      ${checkboxField("Add seal-coat buffer", "includeSeal", page.defaultUnit !== "metric")}
    </div>
    <div class="segment-block is-hidden" data-segment-block>
      <div class="segment-block__head">
        <h3>Segment widths</h3>
        <button class="button button--quiet" type="button" data-add-segment>Add segment</button>
      </div>
      <div class="segment-list" data-segment-list>
        ${segmentField(1, "4.5")}
        ${segmentField(2, "6.0")}
        ${segmentField(3, "7.5")}
      </div>
      <p class="field-note">Enter one representative width per equal-length section. Omit unused fields.</p>
    </div>
  `,
  "deep-pour": ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Waste buffer (%)", "wastePct", "10", "0.1")}
      ${numberField("Product max layer depth (optional)", "maxDepth", "", "0.01")}
      ${numberField("Price / gallon", "pricePerGallon", "105", "0.01")}
    </div>
    <div class="field-grid field-grid--three">
      ${numberField("Length", "length", "48", "0.1")}
      ${numberField("Width", "width", "14", "0.1")}
      ${numberField("Total depth", "depth", "2.5", "0.01")}
    </div>
  `,
  "floor-budget": () => `
    <div class="budget-zones" data-budget-zones>${budgetZone(true)}</div>
    <template data-budget-template>${budgetZone(false)}</template>
    <button class="button button--ghost" type="button" data-add-budget-zone>Add a floor area</button>
    ${numberField("Contractor minimum for this job ($, optional)", "jobMinimum", "", "0.01")}
  `,
  "totalboat-kits": ({ page }) => `
    ${coatingAreaFields(page)}
    <div class="field-grid field-grid--two">${coatingThicknessFields(page)}</div>
    <div class="field-grid field-grid--two">
      ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
      ${numberField("Edges and runoff (%)", "edgePct", "0", "0.1")}
    </div>
    <details class="product-options">
      <summary>Compare kit prices (optional)</summary>
      <div class="field-grid field-grid--three">
        ${TOTALBOAT_TABLETOP_KITS.map(({ label, priceField }) => numberField(`${label} kit price ($)`, priceField, "", "0.01")).join("")}
      </div>
      <p class="field-note">The price comparison uses the sizes with a price entered.</p>
    </details>
  `,
  surface: ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
      ${numberField("Thickness", "depth", "0.125", "0.001")}
      ${numberField("Price / gallon", "pricePerGallon", "78", "0.01")}
    </div>
    <div class="field-grid field-grid--two">
      ${numberField("Length", "length", "72", "0.1")}
      ${numberField("Width", "width", "24", "0.1")}
    </div>
  `,
  "garage-floor": ({ page }) => `
    <div class="field-grid field-grid--two">
      ${unitToggle(page)}
      ${shapeSelect("Measure floor by", "floorMeasure", [["dimensions", "Dimensions"], ["area", "Area"]])}
    </div>
    <div class="field-grid field-grid--two" data-visible-if="floorMeasure" data-visible-value="dimensions">
      ${shapeSelect("Garage size", "sizePreset", [["custom", "Custom size"], ["20x20", "20 × 20 ft"], ["22x22", "22 × 22 ft"], ["24x24", "24 × 24 ft"]])}
      ${numberField("Length", "length", "22", "0.1")}
      ${numberField("Width", "width", "20", "0.1")}
    </div>
    <div class="is-hidden" data-visible-if="floorMeasure" data-visible-value="area">
      ${numberField("Floor area (ft²)", "floorArea", "440", "0.1")}
    </div>
    <div class="field-grid field-grid--two">
      ${numberField("Coats", "coats", "2", "1")}
      ${numberField("Coverage / gallon (sq ft)", "coverageRate", "160", "any")}
      ${numberField("Waste buffer (%)", "wastePct", "7", "0.1")}
      ${numberField("Price / gallon", "pricePerGallon", "62", "0.01")}
    </div>
  `,
  // 地坪包工包料成本：费率和出处在 src/assets/floor-cost-rates.js
  "floor-cost": () => `
    <div class="field-grid field-grid--three">
      <label class="field">
        <span>Garage size</span>
        <select class="custom-select" name="sizePreset">
          <option value="custom">Custom size</option>
          <option value="12x24">1-car (12 × 24 ft)</option>
          <option value="20x20" selected>2-car (20 × 20 ft)</option>
          <option value="24x24">2-car (24 × 24 ft)</option>
          <option value="24x36">3-car (24 × 36 ft)</option>
        </select>
      </label>
      ${numberField("Length (ft)", "length", "20", "0.1")}
      ${numberField("Width (ft)", "width", "20", "0.1")}
    </div>
    <div class="field-grid field-grid--two">
      <label class="field">
        <span>Coating system</span>
        <select class="custom-select" name="system">
          <optgroup label="Professional install (materials + labor)">
            <option value="pro-epoxy" selected>Epoxy, solid color or flake</option>
            <option value="pro-metallic">Metallic epoxy</option>
            <option value="pro-poly">Polyaspartic / polyurea with flake</option>
          </optgroup>
          <optgroup label="DIY kit (materials only)">
            <option value="diy-basic">Basic water-based kit</option>
            <option value="diy-solids">100% solids kit with flake</option>
          </optgroup>
        </select>
      </label>
      <label class="field">
        <span>Floor condition</span>
        <select class="custom-select" name="condition">
          <option value="good" selected>Good: clean, few or no cracks</option>
          <option value="cracks">Cracks or chips to patch</option>
          <option value="moisture">Moisture: needs a vapor barrier</option>
          <option value="resurface">Badly damaged: needs resurfacing</option>
        </select>
      </label>
    </div>
    <div class="field-grid field-grid--one checkbox-row">
      ${checkboxField("DIY only: old coating or sealer, needs a grinder rental", "needsGrinding")}
    </div>
  `,
  // 彩砂撒布量：费率表在 src/assets/calculator.js 的 FLAKE_RATES
  flake: ({page}) => `
    <div class="field-grid field-grid--two">
      ${numberField("Floor area", "surfaceArea", "400", "0.1")}
      ${shapeSelect("Area unit", "areaUnit", [["sqft", "ft²"], ["sqm", "m²"]])}
    </div>
    <div class="field-grid field-grid--two">
      <label class="field">
        <span>Broadcast density</span>
        <select class="custom-select" name="broadcast">
          <option value="full" selected>Full broadcast</option>
          <option value="heavy">Heavy partial</option>
          <option value="medium">Medium partial</option>
          <option value="light">Light partial</option>
          <option value="custom">Custom rate</option>
        </select>
      </label>
      <div data-visible-if="broadcast" data-visible-value="full">
        ${shapeSelect("Flake size", "flakeSize", [["1/4", "1/4 in"], ["1/8", "1/8 in"], ["1/16", "1/16 in"]])}
      </div>
      <div class="is-hidden" data-visible-if="broadcast" data-visible-value="custom">
        ${numberField("Rate (lb per 100 sq ft)", "flakeRate", "10", "0.01")}
      </div>
    </div>
    <div class="field-grid field-grid--three">
      ${numberField("Waste buffer (%)", "wastePct", "10", "0.1")}
      ${numberField("Box or bag size (lb)", "packageLb", page.defaultUnit === "metric" ? "10" : "40", "0.1")}
      ${shapeSelect("Unit", "packageUnit", [["lb","lb"],["kg","kg"]], page.defaultUnit === "metric" ? "kg" : "lb")}
      ${numberField("Price per box (optional)", "packagePrice", "", "0.01")}
    </div>
  `,
  // 湿膜 / 干膜厚度换算，嵌在地坪厚度指南里
  "film-thickness": () => `
    <div class="field-grid field-grid--two">
      ${numberField("Floor area", "surfaceArea", "400", "0.1")}
      ${shapeSelect("Area unit", "areaUnit", [["sqft", "ft²"], ["sqm", "m²"]])}
    </div>
    <div class="field-grid field-grid--two">
      ${numberField("Wet film per coat (mils)", "wetFilm", "10", "0.1")}
      ${numberField("Volume solids (%)", "solidsPct", "100", "0.1")}
    </div>
    <div class="field-grid field-grid--two">
      ${numberField("Coats", "coats", "2", "1")}
      ${numberField("Waste buffer (%)", "wastePct", "10", "0.1")}
    </div>
  `,
  "void-fill": ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Length", "length", "6", "0.1")}
      ${numberField("Width", "width", "2.5", "0.1")}
      ${numberField("Depth", "depth", "1", "0.01")}
    </div>
    <div class="field-grid field-grid--three">
      ${numberField("Waste buffer (%)", "wastePct", "15", "0.1")}
      ${numberField("Price / gallon", "pricePerGallon", "88", "0.01")}
      ${checkboxField("Overfill for sanding", "includeSeal", true)}
    </div>
  `,
  round: ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Diameter", "diameter", "28", "0.1")}
      ${numberField("Depth", "depth", "0.75", "0.01")}
      ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
    </div>
    ${priceField(page)}
  `,
  sphere: ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Diameter", "diameter", "4", "0.1")}
      ${numberField("Waste buffer (%)", "wastePct", "10", "0.1")}
      ${numberField("Price / gallon", "pricePerGallon", "90", "0.01")}
    </div>
  `,
  cylinder: ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Diameter", "diameter", "3", "0.1")}
      ${numberField("Height", "depth", "5", "0.1")}
      ${numberField("Waste buffer (%)", "wastePct", "10", "0.1")}
    </div>
    ${priceField(page)}
  `,
  cube: ({ page }) => `
    <div class="field-grid field-grid--four">
      ${unitToggle(page)}
      ${numberField("Side length", "length", "1.5", "0.1")}
      ${numberField("Waste buffer (%)", "wastePct", "12", "0.1")}
      ${numberField("Price / gallon", "pricePerGallon", "90", "0.01")}
    </div>
  `,
  coaster: ({ page }) => `
    <div class="field-grid field-grid--three input-settings">
      ${unitToggle(page)}
      ${shapeSelect("Shape", "shape", [["round", "Round"], ["rectangle", "Square / rectangle"]])}
      ${numberField(plannerText(page.locale, "count"), "count", "6", "1")}
    </div>
    <div class="field-grid field-grid--two" data-group="round">
      ${numberField("Diameter", "diameter", "4", "0.1")}
    </div>
    <div class="field-grid field-grid--two is-hidden" data-group="rectangle">
      ${numberField("Length", "length", "4", "0.1")}
      ${numberField("Width", "width", "4", "0.1")}
    </div>
    <div class="field-grid field-grid--two">
      ${numberField("Depth", "depth", "0.25", "0.01")}
      ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
    </div>
    ${priceField(page)}
  `,
  mold: ({ page }) => `
    <div class="field-grid field-grid--two">
      ${shapeSelect(plannerText(page.locale, "moldMethod"), "moldMethod", [["geometry", plannerText(page.locale, "geometry")], ["capacity", plannerText(page.locale, "capacity")]])}
      ${numberField(plannerText(page.locale, "count"), "count", "1", "1")}
    </div>
    ${unitToggle(page)}
    <div data-visible-if="moldMethod" data-visible-value="geometry">
      ${shapeSelect("Shape", "shape", [["rectangle", "Rectangle"], ["round", "Round"]])}
      <div class="field-grid field-grid--three" data-group="rectangle">
        ${numberField("Length", "length", "12", "0.1")}
        ${numberField("Width", "width", "8", "0.1")}
        ${numberField("Depth", "depth", "1", "0.01")}
      </div>
      <div class="field-grid field-grid--two is-hidden" data-group="round">
        ${numberField("Diameter", "diameter", "10", "0.1")}
        ${numberField("Depth", "depthRound", "1", "0.01")}
      </div>
    </div>
    <div class="is-hidden" data-visible-if="moldMethod" data-visible-value="capacity">
      ${numberField(plannerText(page.locale, "capacityMl"), "capacityMl", "50", "0.1")}
      <details class="product-options">
        <summary>Add other mold sizes (optional)</summary>
        <p class="field-note">Enter the mixed volume of one cavity or one complete set for each additional size, then the number to fill.</p>
        <div class="field-grid field-grid--two">
          ${numberField("Group 2 capacity (mL)", "moldCapacity2", "", "0.1")}${numberField("Group 2 count", "moldCount2", "", "1")}
          ${numberField("Group 3 capacity (mL)", "moldCapacity3", "", "0.1")}${numberField("Group 3 count", "moldCount3", "", "1")}
        </div>
      </details>
    </div>
    ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
    ${priceField(page)}
  `,
  dice: ({ page }) => `
    <div class="field-grid field-grid--two">
      ${shapeSelect(plannerText(page.locale, "moldMethod"), "moldMethod", [["cube", plannerText(page.locale, "cubeBlank")], ["capacity", plannerText(page.locale, "measuredDice")]])}
      ${numberField(plannerText(page.locale, "count"), "count", "7", "1")}
    </div>
    ${unitToggle(page)}
    <div data-visible-if="moldMethod" data-visible-value="cube">
      ${numberField("Side length", "length", "1.6", "0.01")}
    </div>
    <div class="is-hidden" data-visible-if="moldMethod" data-visible-value="capacity">
      ${numberField(plannerText(page.locale, "capacityMl"), "capacityMl", "35", "0.1")}
    </div>
    ${numberField("Waste buffer (%)", "wastePct", "12", "0.1")}
    ${priceField(page)}
  `,
  pricing: ({ page }) => pricingForm(page),
  cost: () => `
    <div class="field-grid field-grid--four">
      ${shapeSelect("Quantity unit", "costUnit", [
        ["gallons", "Gallons"],
        ["liters", "Liters"]
      ])}
      ${numberField("Quantity needed", "quantity", "3", "0.01")}
      ${numberField("Waste buffer (%)", "wastePct", "8", "0.1")}
      ${numberField("Price / gallon", "pricePerGallon", "95", "0.01")}
    </div>
  `,
  "mix-ratio": () => `
    <div class="sample-actions"><button type="button" data-mix="volume">300 mL · 1:1</button><button type="button" data-mix="weight">290 g · 100:45</button></div>
    <p class="field-note"><a href="#label-library">Use a manufacturer's ratio ↓</a> <span data-current-product role="status"></span></p>
    <p data-basis-note hidden role="status">The measuring basis changed. Enter the new total and both parts from the label. Weight and volume ratios can differ.</p>
    <div class="field-grid field-grid--two">
      ${numberField("Total mixed batch", "quantity", "300", "any")}
      ${shapeSelect("Batch unit and ratio basis", "mixUnit", Object.entries(MIX_RATIO_UNITS).map(([unit, { label, basis }]) => [unit, `${label} · ${basis}`]))}
      ${numberField("Part A ratio (resin)", "ratioA", "2", "any")}
      ${numberField("Part B ratio (hardener)", "ratioB", "1", "any")}
      ${numberField("Equal batches", "batchCount", "1", "1")}
    </div>
  `,
  converter: () => `
    <div class="field-grid field-grid--four">
      ${numberField("Value", "quantity", "231", "0.01")}
      ${shapeSelect("From unit", "fromUnit", [
        ["cubicInches", "Cubic inches"],
        ["gallons", "Gallons"],
        ["quarts", "Quarts"],
        ["fluidOunces", "Fluid ounces"],
        ["liters", "Liters"],
        ["kilograms", "kg"], ["grams", "g"], ["cm3", "cm³"], ["milliliters", "Milliliters"]
      ])}
      ${shapeSelect("To unit", "toUnit", [
        ["gallons", "Gallons"],
        ["quarts", "Quarts"],
        ["fluidOunces", "Fluid ounces"],
        ["liters", "Liters"],
        ["kilograms", "kg"], ["grams", "g"], ["cm3", "cm³"], ["milliliters", "Milliliters"],
        ["cubicInches", "Cubic inches"]
      ])}
      <div data-conversion-density>${numberField("Mixed density (kg/L)", "density", "1.10", "any")}</div>
      ${shapeSelect("Display system", "unit", [
        ["imperial", "Imperial"],
        ["metric", "Metric"]
      ])}
    </div>
  `
};

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 文案里的正文链接写成 [锚文本](slug)，先整体转义再还原成站内链接；slug 只允许站内路径字符
const INLINE_LINK = /\[([^\]]+)\]\(([a-z0-9-]+(?:\/[a-z0-9-]+)*|\/)\)/g;

function richText(value = "") {
  return escapeHtml(value).replace(INLINE_LINK, (_, text, slug) => `<a href="${hrefFor(slug === "/" ? "" : slug)}">${text}</a>`);
}

// 结构化数据等纯文本场合只保留锚文本
function plainText(value = "") {
  return String(value).replace(INLINE_LINK, "$1");
}

function hrefFor(slug) {
  if (!slug) return "/";
  const [pathPart, hashPart] = String(slug).split("#");
  const base = pathPart ? `/${pathPart}/` : "/";
  return hashPart ? `${base}#${hashPart}` : base;
}

function renderVisual(visual) {
  if (!visual?.src) return "";
  return `
    <section class="section visual-section">
      <figure class="visual-guide">
        <a href="${escapeHtml(visual.src)}"><img src="${escapeHtml(visual.src)}" width="${escapeHtml(visual.width || 1200)}" height="${escapeHtml(visual.height || 675)}" alt="${escapeHtml(visual.alt || "")}" loading="lazy" decoding="async" /></a>
        ${visual.caption ? `<figcaption>${escapeHtml(visual.caption)}</figcaption>` : ""}
      </figure>
    </section>
  `;
}

function uiText(page, key, fallback) {
  return page?.ui?.[key] || (page?.locale && page.locale !== "en" ? getUiLocale(page.locale)?.[key] : null) || fallback;
}

function categoryLabel(page, localePage = page) {
  if (page?.pageType === "guide") return uiText(localePage, "guides", "Guides");
  if (page?.pageType === "calculator") return uiText(localePage, "calculators", "Calculators");
  return uiText(localePage, "site", "Site");
}

function localizeFormMarkup(markup, page) {
  const localeDefaults = page?.locale && page.locale !== "en" ? (getUiLocale(page.locale)?.formReplacements || {}) : {};
  const merged = { ...localeDefaults, ...(page?.ui?.formReplacements || {}) };
  const replacements = Object.entries(merged).sort(([a], [b]) => b.length - a.length);
  const translate = (text) => {
    const key = text.trim().replaceAll("&#39;", "'").replaceAll("&apos;", "'");
    const direct = toolText(page.locale, key);
    if (direct !== key) return escapeHtml(direct);
    const unit = { "Cubic inches":"in³", Quarts:"US qt", Gallons:"US gal", "Fluid ounces":"US fl oz", Milliliters:"mL", Liters:"L" }[key];
    if (typeof unit === "string") return unit;
    if (/ · (volume|weight)$/.test(key)) {
      const symbol = key.match(/\(([^)]+)\)/)?.[1] || (key.includes("gallons") ? "US gal" : "L");
      return escapeHtml(symbol+" · "+toolText(page.locale,key.split(" · ")[1]));
    }
    if (key.endsWith("kit price ($)")) return escapeHtml(toolText(page.locale,"Price")+" · "+key.split(" kit")[0]+" ("+page.currency+")");
    if (/^Group [23] /.test(key)) return "№ "+key[6]+" · "+(key.includes("capacity")?"mL":"×");
    return replacements.reduce(
    (current, [source, replacement]) => current.replaceAll(escapeHtml(source), escapeHtml(replacement)),
    text
  );
  };
  // Localize display text and accessible names. Field names, option values and data attributes are JS contracts.
  let localized = replacements.length ? markup.replace(/<[^>]+>|[^<]+/g, (part) => part.startsWith("<")
    ? part.replace(/\baria-label="([^"]+)"/g, (_, label) => 'aria-label="' + translate(label) + '"')
    : translate(part)) : markup;

  if (page?.priceUnit === "liter") {
    localized = localized
      .replace(/name="pricePerGallon" value="[\d.]+"/g, `name="pricePerGallon" value="${page.currency === "BRL" ? "85" : "28"}"`)
      .replace('name="coverageRate" value="160" step="1"', 'name="coverageRate" value="8" step="0.1"')
      .replace('name="length" value="22" step="0.1"', 'name="length" value="6" step="0.1"')
      .replace('name="width" value="20" step="0.1"', 'name="width" value="3" step="0.1"');
  }

  return localized;
}

function shapeSelect(label, name, options, defaultValue = options[0]?.[0]) {
  if (options.length <= 3) {
    const buttons = options
      .map(([value, text], i) =>
        `<button type="button" class="pill-toggle__btn${value === defaultValue ? " is-active" : ""}" aria-pressed="${value === defaultValue}" data-value="${escapeHtml(value)}">${escapeHtml(text)}</button>`
      )
      .join("");
    return `
      <div class="field">
        <span>${escapeHtml(label)}</span>
        <div class="pill-toggle" role="group" aria-label="${escapeHtml(label)}" data-pill-toggle data-pill-name="${escapeHtml(name)}">
          <input type="hidden" name="${escapeHtml(name)}" value="${escapeHtml(defaultValue)}" />
          ${buttons}
        </div>
      </div>
    `;
  }

  const opts = options
    .map(([value, text]) => `<option value="${escapeHtml(value)}" ${value === defaultValue ? "selected" : ""}>${escapeHtml(text)}</option>`)
    .join("");
  return `
    <label class="field">
      <span>${escapeHtml(label)}</span>
      <select class="custom-select" name="${escapeHtml(name)}">
        ${opts}
      </select>
    </label>
  `;
}

function numberField(label, name, value, step) {
  const minimum = ["count", "coats", "kitsOnHand"].includes(name) ? "1" : "0";
  const maximum = name.endsWith("Pct") ? ' max="100"' : "";
  return `
    <label class="field">
      <span>${escapeHtml(label)}</span>
      <input type="number" name="${escapeHtml(name)}" value="${escapeHtml(value)}" step="${escapeHtml(step)}" min="${minimum}"${maximum} inputmode="decimal" />
    </label>
  `;
}

function checkboxField(label, name, checked = false) {
  return `
    <label class="check">
      <input type="checkbox" name="${escapeHtml(name)}" ${checked ? "checked" : ""} />
      <span>${escapeHtml(label)}</span>
    </label>
  `;
}

function unitToggle(page = {}) {
  return shapeSelect("Unit system", "unit", [
    ["imperial", "Imperial"],
    ["metric", "Metric"]
  ], page.defaultUnit || "imperial");
}

function priceField(page = {}) {
  const priceLabel = plannerText(page.locale, page.priceUnit === "liter" ? "priceLiter" : "priceGallon");
  return `
    <div class="field-grid field-grid--one">
      ${numberField(priceLabel, "pricePerGallon", page.priceUnit === "liter" ? "28" : "85", "0.01")}
    </div>
  `;
}

function budgetZone(first) {
  return `<fieldset class="budget-zone" data-budget-zone>
    <legend data-budget-zone-title>Area 1</legend>
    <div class="field-grid field-grid--two">
      <label class="field"><span>Area name</span><input type="text" name="zoneName" maxlength="60" value="${first ? "Garage" : ""}" /></label>
      ${shapeSelect("Measure by", "budgetAreaMode", [["area", "Area"], ["dimensions", "Length and width"]])}
    </div>
    <div data-visible-if="budgetAreaMode" data-visible-value="area">
      ${numberField("Floor area (ft²)", "surfaceArea", first ? "400" : "", "0.1")}
    </div>
    <div class="field-grid field-grid--two is-hidden" data-visible-if="budgetAreaMode" data-visible-value="dimensions">
      ${numberField("Length (ft)", "length", first ? "20" : "", "0.1")}
      ${numberField("Width (ft)", "width", first ? "20" : "", "0.1")}
    </div>
    <div class="field-grid field-grid--two">
      ${shapeSelect("Coating system", "system", [
        ["pro-epoxy", "Professional solid-color epoxy"],
        ["pro-flake", "Professional flake epoxy"],
        ["pro-metallic", "Professional metallic epoxy"],
        ["pro-poly", "Professional polyaspartic / polyurea"],
        ["diy-basic", "DIY water-based epoxy kit"],
        ["diy-solids", "DIY 100% solids kit with flake"]
      ], first ? "pro-flake" : "pro-epoxy")}
      ${shapeSelect("Slab preparation", "condition", [
        ["good", "Basic prep included"], ["cracks", "Crack and chip patching"],
        ["moisture", "Add a specified moisture barrier"], ["resurface", "Concrete resurfacing"]
      ])}
    </div>
    <details class="product-options">
      <summary>Enter quote amounts (optional)</summary>
      <div class="field-grid field-grid--two">
        ${numberField("Coating quote for this area ($)", "coatingQuote", "", "0.01")}
        ${numberField("Prep quote for this area ($)", "prepQuote", "", "0.01")}
      </div>
      <p class="field-note">If a quote already includes prep, enter its total under coating and set prep to 0.</p>
    </details>
    <button class="button button--ghost button--small" type="button" data-remove-budget-zone${first ? " hidden" : ""}>Remove area</button>
  </fieldset>`;
}

function coatingAreaFields(page, directArea = false) {
  const t = (key) => plannerText(page.locale, key);
  const metric = page.defaultUnit === "metric";
  return `
    <div class="field-grid field-grid--two">
      ${unitToggle(page)}
      ${directArea ? '<input type="hidden" name="dimensionMode" value="area" />' : shapeSelect(t("inputMode"), "dimensionMode", [["area", t("directArea")], ["dimensions", t("dimensions")]])}
    </div>
    <div class="field-grid field-grid--two" data-visible-if="dimensionMode" data-visible-value="area">
      ${numberField(t("area"), "surfaceArea", metric ? "10" : "20", "0.1")}
      ${shapeSelect(t("areaUnit"), "areaUnit", [["sqft", "ft²"], ["sqm", "m²"]], metric ? "sqm" : "sqft")}
    </div>
    <div class="is-hidden" data-visible-if="dimensionMode" data-visible-value="dimensions">
      ${shapeSelect("Shape", "shape", [["rectangle", "Rectangle"], ["round", "Round"]])}
      <div class="field-grid field-grid--two" data-group="rectangle">
        ${numberField("Length", "length", "72", "0.1")}${numberField("Width", "width", "30", "0.1")}
      </div>
      <div data-group="round" class="is-hidden">${numberField("Diameter", "diameter", "24", "0.1")}</div>
    </div>
  `;
}

function coatingThicknessFields(page) {
  const t = (key) => plannerText(page.locale, key);
  const metric = page.defaultUnit === "metric";
  return `${numberField(t("thickness"), "thickness", metric ? "1" : "0.125", "0.001")}
    ${shapeSelect(t("thicknessUnit"), "thicknessUnit", [["mm", "mm"], ["in", "in"], ["mil", "mil"]], metric ? "mm" : "in")}`;
}

function countertopDetails() {
  return `<details class="product-options" data-countertop>
    <summary>Additional countertop surfaces</summary>
    <p class="field-note">Use non-overlapping runs. Enter both dimensions for each item you need to include.</p>
    <div class="field-grid field-grid--two">
      ${numberField("Second run length", "runLength", "", "0.1")}${numberField("Second run width", "runWidth", "", "0.1")}
      ${numberField("Cutout length", "cutoutLength", "", "0.1")}${numberField("Cutout width", "cutoutWidth", "", "0.1")}
      ${numberField("Exposed edge length", "edgeLength", "", "0.1")}${numberField("Edge height", "edgeHeight", "", "0.1")}
      ${numberField("Backsplash length", "splashLength", "", "0.1")}${numberField("Backsplash height", "splashHeight", "", "0.1")}
    </div>
  </details>`;
}

function localPriceForm(page) {
  const w=priceText(page.locale), br=page.locale==="pt-BR";
  const money=br?"R$":"€";
  const field=(key,name,value)=>numberField(w[key],name,value,"any");
  const rates=[["spread","m²/L","5"],["mass","kg/m²","0.28"],["wet","mm","0.2"]];
  return `<input type="hidden" name="unit" value="metric">
    <div class="field-grid field-grid--three">
      ${field("area","surfaceArea","20")}${field("coats","coats","2")}${field("extra","wastePct","10")}
    </div>
    ${shapeSelect(w.method,"priceMethod",rates.map(([mode,unit])=>[mode,unit]))}
    ${rates.map(([mode,unit,rate])=>`<div class="field-grid field-grid--two${mode==="spread"?"":" is-hidden"}" data-visible-if="priceMethod" data-visible-value="${mode}">
      ${numberField(stockText(page.locale)[mode==="spread"?"label":mode],mode+"Rate",rate,"any")}
      ${numberField(w.unitPrice+" ("+money+"/"+(mode==="mass"?"kg":"L")+")",mode+"Price",mode==="mass"?(br?"60":"18"):(br?"85":"25"),"any")}
    </div>`).join("")}
    <div class="field-grid field-grid--two">${field("labor","laborRate",br?"35":"12")}${field("prep","prepTotal",br?"250":"100")}</div>
    ${field("bid","bidTotal",br?"1800":"600")}`;
}

function localFloorForm(page) {
  const w = floorText(page.locale);
  const number = (name,key,value="")=>numberField(w[key],name,value,"any");
  return `<input type="hidden" name="unit" value="metric">
    <div class="sample-actions"><a href="?example=budget#calculator">${w.load}</a></div>
    <div class="field-grid field-grid--three">
      ${number("surfaceArea","area","36")}${number("coats","coats","2")}${number("wastePct","extra","10")}
    </div>
    ${["primer","finish"].map((key,i)=>`<fieldset class="pack"><legend>${w[key]}</legend>
      <div class="field-grid field-grid--three">
        ${number(key+"Rate","rate",i?"0.25":"0.15")}${number(key+"Size","size",i?"10":"5")}${number(key+"Price","price")}
      </div>
    </fieldset>`).join("")}
    <div class="field-grid field-grid--two">${number("laborRate","labor")}${number("prepTotal","prep")}</div>`;
}

function stockFields(page) {
  const w = stockText(page.locale);
  const t = key => plannerText(page.locale,key);
  return `<div class="coverage-measurements is-hidden" data-visible-if="coverageGoal" data-visible-value="stock">
    <div class="stock-presets">${[[1,"kg"],[5,"kg"],[1,"L"],[5,"L"],[20,"L"]].map(([n,u])=>`<button type="button" data-stock-amount="${n}" data-stock-unit="${u}">${n} ${u}</button>`).join("")}</div>
    <div class="field-grid field-grid--two">
      ${numberField(w.stock,"stockQuantity","1","any")}
      ${shapeSelect(w.unit,"stockUnit",[["kg","kg"],["L","L"]])}
    </div>
    ${shapeSelect(t("coverageMethod"),"stockMethod",[["wet","mm"],["label","m²/L"],["mass","kg/m²"]])}
    ${[["wet","stockThickness","1"],["label","stockSpread","5"],["mass","stockRate","0.25"]].map(([key,field,value])=>`<div data-visible-if="stockMethod" data-visible-value="${key}">${numberField(w[key],field,value,"any")}
      ${key==="wet" ? `<div class="stock-presets stock-wet">${[0.5,1,2].map(mm=>`<button type="button" data-stock-mm="${mm}">${mm.toLocaleString(page.numberLocale || "en-US")} mm</button>`).join("")}</div>` : ""}</div>`).join("")}
    <div data-stock-density>${numberField(w.density,"stockDensity","1.1","any")}<p class="field-note">${w.note}</p>${densityChoices(page.locale)}</div>
  </div>`;
}

function coatingForm(page, areaCost = false, sealCoat = false) {
  const t = (key) => plannerText(page.locale, key);
  const metric = page.defaultUnit === "metric";
  const example = {
    "pt-BR": ["Carregar exemplo", "Consumo por demão", "Densidade", "Preço ilustrativo, só material. Troque pelo seu preço por litro."],
    es: ["Cargar ejemplo", "Consumo por capa", "Densidad", "Precio de ejemplo, solo material. Introduce tu precio por litro."],
    de: ["Beispiel laden", "Verbrauch je Schicht", "Dichte", "Beispielpreis nur für das Material. Eigenen Literpreis einsetzen."],
    it: ["Carica esempio", "Consumo per mano", "Densità", "Prezzo di esempio del solo materiale. Inserisci il tuo prezzo al litro."],
    fr: ["Charger l’exemple", "Consommation par couche", "Masse volumique", "Prix indicatif du matériau seul. Saisissez votre prix au litre."]
  }[page.locale];
  const reverse = page.calculatorType === "coating";
  const w = stockText(page.locale);
  const kits = page.slug === "epoxy-coverage-calculator";
  const countertop = page.calculatorType === "countertop";
  const forward = `
    ${example && page.canonicalKey === "epoxy-coverage-calculator" ? `<div class="sample-actions"><a href="?example=sika#calculator">${example[0]} · 36 m² · Sikafloor-264${page.locale === "de" ? " Plus" : ""}</a></div>` : ""}
    ${coatingAreaFields(page, areaCost || sealCoat)}
    ${countertop ? countertopDetails() : ""}
    ${sealCoat && !metric ? '<input type="hidden" name="coverageMethod" value="label" />' : shapeSelect(t("coverageMethod"), "coverageMethod", [["thickness", t("thicknessMethod")], ["label", t("labelMethod")], ...(example ? [["mass",example[1]+" (kg/m²)"]] : [])])}
    ${example ? `<div class="is-hidden" data-visible-if="coverageMethod" data-visible-value="mass">
      <div class="field-grid field-grid--two">${numberField(example[1]+" (kg/m²)", "massRate", "0.28", "any")}${numberField(example[2]+" (kg/L)", "density", page.locale === "de" ? "1.48" : "1.4", "any")}</div>
      <p class="field-note">${example[3]}</p></div>` : ""}
    <div class="field-grid field-grid--two${sealCoat && !metric ? " is-hidden" : ""}" data-visible-if="coverageMethod" data-visible-value="thickness">
      ${coatingThicknessFields(page)}
    </div>
    <div class="field-grid field-grid--two${sealCoat && !metric ? "" : " is-hidden"}" data-visible-if="coverageMethod" data-visible-value="label">
      ${numberField(t("coverage"), "coverageRate", metric ? "8" : sealCoat ? "42.7" : "160", "0.1")}
      ${shapeSelect(t("coverageUnit"), "coverageUnit", [["sqft-gallon", "ft² / US gal"], ["sqm-liter", "m² / L"]], metric ? "sqm-liter" : "sqft-gallon")}
    </div>
  `;
  return `
    ${reverse ? `
      ${shapeSelect(w.goal, "coverageGoal", [["area", w.needed], ["stock", w.area], ...(kits ? [["kits","Area my kits cover"]] : [])])}
      ${stockFields(page)}
      <div class="coverage-measurements" data-visible-if="coverageGoal" data-visible-value="area">${forward}</div>
      ${kits ? `<div class="coverage-measurements is-hidden" data-visible-if="coverageGoal" data-visible-value="kits">
        <div class="field-grid field-grid--three">
          ${numberField("Kits on hand", "kitsOnHand", "2", "1")}
          ${numberField("Mixed yield per kit", "availableKitSize", "1", "0.01")}
          ${shapeSelect("Kit volume unit", "availableKitUnit", [["gallons", "US gal"], ["liters", "L"]])}
        </div>
        <div class="field-grid field-grid--two">
          ${numberField("Label coverage per coat", "kitCoverageRate", "160", "0.1")}
          ${shapeSelect("Coverage rate unit", "kitCoverageUnit", [["sqft-gallon", "ft² / US gal"], ["sqm-liter", "m² / L"]])}
        </div>
      </div>` : ""}` : forward}
    <div class="field-grid field-grid--three">
      ${numberField(t("coats"), "coats", "1", "1")}
      ${numberField("Waste buffer (%)", "wastePct", "10", "0.1")}
      ${numberField(countertop ? "Extra runoff (%)" : t("edgePct"), "edgePct", sealCoat || areaCost || countertop ? "0" : "4", "0.1")}
    </div>
    <div class="field-grid field-grid--two"${reverse ? ' data-visible-if="coverageGoal" data-visible-value="area"' : ""}>
      ${priceField(page)}
      ${areaCost ? numberField(t("otherCost"), "otherCost", "0", "0.01") : ""}
    </div>
  `;
}

function pricingForm(page) {
  const t = (key) => plannerText(page.locale, key);
  const fields = [
    ["resinMl", "resinMl", "120"], ["resinPrice", "resinPrice", "28"],
    ["supplies", "supplies", "2"], ["packaging", "packaging", "1.5"],
    ["laborHours", "laborHours", "0.5"], ["hourlyRate", "hourlyRate", "20"],
    ["overhead", "overhead", "2"], ["failurePct", "failurePct", "5"],
    ["feePct", "feePct", "10"], ["fixedFee", "fixedFee", "0.3"], ["marginPct", "marginPct", "25"]
  ];
  return `<p class="field-note">${escapeHtml(t("perPiece"))} · ${escapeHtml(page.currency || "USD")}</p>
    <div class="field-grid field-grid--two">${fields.map(([key, name, value]) => numberField(t(key), name, value, "0.01")).join("")}</div>`;
}

function productFields(page) {
  const type = page.calculatorType;
  if (page.compactEstimate || ["local-price", "local-floor", "mix-ratio", "floor-cost", "floor-budget", "totalboat-kits", "converter", "pricing", "flake", "film-thickness"].includes(type)) return "";
  const t = (key) => plannerText(page.locale, key);
  const mixing = type !== "cost";
  const pouring = type === "river" || type === "deep-pour";
  const showLimits = mixing && !["garage-floor", "area-cost"].includes(type);
  const reverse = page.calculatorType === "coating";
  return `<details class="product-options"${type === "deep-pour" ? " open" : ""}${reverse ? ' data-visible-if="coverageGoal" data-visible-value="area"' : ""}>
    <summary>${escapeHtml(t("productDetails"))}</summary>
    ${mixing ? `<div class="field-grid field-grid--two">
      ${shapeSelect(t("ratio"), "mixRatio", [["unknown", t("unknown")], ["1:1", "1:1"], ["2:1", "2:1"], ["3:1", "3:1"], ["custom", t("custom")]])}
      ${shapeSelect(t("ratioBasis"), "ratioBasis", [["volume", t("byVolume")], ["weight", t("byWeight")]])}
    </div>
    <div class="field-grid field-grid--two is-hidden" data-visible-if="mixRatio" data-visible-value="custom">
      ${numberField(t("ratioA"), "ratioA", "2", "0.01")}${numberField(t("ratioB"), "ratioB", "1", "0.01")}
    </div>` : ""}
    ${showLimits ? `<div class="field-grid field-grid--two">
      ${type === "deep-pour" ? "" : numberField(t("maxDepth"), "maxDepth", "", "0.01")}
      ${numberField(t("maxBatch"), "maxBatchLiters", "", "0.01")}
      ${pouring ? numberField("Maximum volume in one lift (L, optional)", "maxLayerLiters", "", "0.01") : ""}
    </div>` : ""}
    ${pouring ? `
      <p class="field-note">${escapeHtml(uiText(page, "pourLimitsNote", "Enter limits for your exact product, casting size and temperature. Check the"))} <a href="${hrefFor(getLocalizedSlug("epoxy-resin-calculators-by-brand", page.locale || "en"))}">${escapeHtml(uiText(page, "brandDataLink", "manufacturer data and kit sizes"))}</a>.</p>
      <label class="field">
        <span>${escapeHtml(uiText(page, "kitSizesToCompare", "Kit sizes to compare"))}</span>
        <select class="custom-select" name="pourProduct">
          <option value="custom">${escapeHtml(uiText(page, "enterOwnKitSize", "Enter my own kit size"))}</option>
          ${Object.entries(POUR_PRODUCTS).map(([id, { label }]) => `<option value="${id}">${escapeHtml(label)}</option>`).join("")}
        </select>
      </label>
    ` : ""}
    <div class="field-grid field-grid--two"${pouring ? ' data-visible-if="pourProduct" data-visible-value="custom"' : ""}>
      ${numberField(t("kitSize"), "kitSize", "", "0.01")}
      ${shapeSelect(t("kitUnit"), "kitUnit", [["liters", "L"], ["gallons", "US gal"]])}
    </div>
  </details>`;
}

function configuredForm(page) {
  const template = FORM_TEMPLATES[page.calculatorType];
  if (!template) return "";
  let markup = template({ page });
  if (page.supportsCount && !markup.includes('name="count"')) {
    markup += numberField(plannerText(page.locale, "count"), "count", "1", "1");
  }
  if (page.calculatorType === "river") {
    markup += `<div class="field-grid field-grid--two">${numberField("Seepage allowance (%)", "seepagePct", "8", "0.1")}${numberField("Seal-coat allowance (%)", "sealPct", "5", "0.1")}</div>`;
  }
  markup += productFields(page);
  markup = localizeFormMarkup(markup, page);
  for (const [name, value] of Object.entries(page.formDefaults || {})) {
    if (!markup.includes(`name="${name}"`)) throw new Error(`${page.slug}: unknown default ${name}`);
    markup = markup.replace(new RegExp(`(name="${name}"[^>]*?value=")[^"]*(")`, "g"), (_, before, after) => `${before}${escapeHtml(value)}${after}`);
    // 下拉框的默认项：把 selected 移到指定选项上
    markup = markup.replace(new RegExp(`<select[^>]*name="${name}"[\\s\\S]*?</select>`, "g"), (select) =>
      {
        const option = `<option value="${escapeHtml(value)}"`;
        if (!select.includes(option)) throw new Error(`${page.slug}: invalid ${name}=${value}`);
        return select.replace(/ selected(?=\s*>)/g, "").replace(option, option + " selected");
      });
  }
  return markup;
}

function segmentField(index, value) {
  return `
    <label class="field field--segment">
      <span>Segment ${index} width</span>
      <input type="number" name="segmentWidth${index}" value="${escapeHtml(value)}" step="0.1" inputmode="decimal" />
    </label>
  `;
}

function renderFaqs(faqs = [], page = {}) {
  if (!faqs.length) return "";
  return `
    <section class="section questions" id="questions">
      <div class="section-heading">
        <p class="eyebrow">${escapeHtml(uiText(page, "faqEyebrow", "FAQ"))}</p>
        <h2>${escapeHtml(uiText(page, "faqHeading", "Common questions"))}</h2>
      </div>
      <div class="faq-list">
        ${faqs
          .map(
            (item) => `
            <details class="faq">
              <summary>${escapeHtml(item.q)}</summary>
              <p>${richText(item.a)}</p>
            </details>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderLinkDirectory(cards) {
  if (!cards?.length) return "";
  return `<ul class="link-directory" role="list">
    ${cards.map(({slug, title, text}) => `<li><a href="${hrefFor(slug)}">
      <strong>${escapeHtml(title)}</strong>${text ? `<span>${escapeHtml(text)}</span>` : ""}
    </a></li>`).join("")}
  </ul>`;
}

function renderRelated(page, pageMap) {
  const linked = new Set((page.sections || []).flatMap(section =>
    (section.actions || []).map(action => action.href?.split(/[?#]/)[0])));
  const cards = [...new Set(page.related || [])].map(slug => pageMap.get(slug))
    .filter(card => card && !linked.has(hrefFor(card.slug))).slice(0, 4);
  if (!cards.length) return "";
  return `<section class="section related-section">
    <h2>${escapeHtml(uiText(page, "relatedHeading", "Related tools and guides"))}</h2>
    <div class="related-links">${cards.map(card=>`<a href="${hrefFor(card.slug)}">
      <span>${escapeHtml(categoryLabel(card,page))}</span>${escapeHtml(card.h1)}
      ${page.pageType === "guide" ? "" : `<small>${escapeHtml(card.description)}</small>`}</a>`).join("")}</div>
  </section>`;
}

function renderBullets(title, bullets = [], className = "") {
  if (!bullets.length) return "";
  return `
    <section class="section ${className}">
      <div class="section-heading">
        <h2>${escapeHtml(title)}</h2>
      </div>
      <ul class="bullet-list">
        ${bullets.map((item) => `<li>${richText(item)}</li>`).join("")}
      </ul>
    </section>
  `;
}

function renderTable(table) {
  if (!table?.rows?.length) return "";
  const stacked = table.rows.some(row=>row.some(cell=>String(cell?.label || cell).length>52))
    || table.headers.some(label=>label.length>27);
  const renderCell = (cell) => cell?.url
    ? `<a href="${escapeHtml(cell.url)}">${escapeHtml(cell.label)}</a>`
    : escapeHtml(cell);
  return `
    <div class="data-table-wrap${stacked ? " text-table" : ""}" tabindex="0">
      <table class="data-table">
        <thead><tr>${table.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr></thead>
        <tbody>
          ${table.rows.map((row) => `<tr>${row.map((cell, index) => (index === 0 ? `<th scope="row">${renderCell(cell)}</th>` : `<td data-heading="${escapeHtml(table.headers[index])}">${renderCell(cell)}</td>`)).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
    ${table.note ? `<p class="table-note">${richText(table.note)}</p>` : ""}
  `;
}

// 计算器页顶部的直接答案：问句标题 + 一段答案 + 可选表格
function renderReference(page, guide = false) {
  const art = renderVisual(page.visual);
  const diagram = renderMeasurement(page);
  const visuals = art && diagram
    ? `<div class="reference-pair">${art}${diagram}</div>` : "";
  const heading = guide && (!page.locale || page.locale === "en") ? uiText(page,"directAnswerHeading","The short answer") : page.answerHeading || page.h1;
  const summary = page.answer ? `<div class="reference-copy">
      <h2>${escapeHtml(heading)}</h2><p class="lead">${richText(page.answer)}</p>
    </div>` : "";
  const takeaways = page.takeaways?.length ? `<div class="takeaways">
    <h3>${escapeHtml(uiText(page,"takeaways","Takeaways"))}</h3>
    <ul class="bullet-list">${page.takeaways.map(item=>`<li>${richText(item)}</li>`).join("")}</ul>
  </div>` : "";
  if (!art && !diagram && !summary && !takeaways && !page.answerTable) return "";
  return `<section class="section reference" id="reference">
    <div class="reference-main">${summary}${visuals ? "" : art || diagram}${takeaways}</div>
    ${visuals}${renderTable(page.answerTable)}
  </section>`;
}

function sectionId(section,index) {
  return section.id || "topic-" + (index + 1);
}

function renderContents(page) {
  if (page.slug === "guides" || page.canonicalKey === "guides" || !page.sections?.length || page.sections.length < 4) return "";
  const label = {"pt-BR":"Nesta página", es:"En esta página", fr:"Sur cette page", de:"Auf dieser Seite", it:"In questa pagina"}[page.locale];
  return `<details class="contents">
    <summary>${escapeHtml(uiText(page,"contents",label || "On this page"))}</summary>
    <nav>${page.sections.map((section,i)=>`<a href="#${escapeHtml(sectionId(section,i))}">${escapeHtml(section.title)}</a>`).join("")}
    ${page.faq?.length ? '<a href="#questions">FAQ</a>' : ""}</nav>
  </details>`;
}

function renderHero(page) {
  return `
    <section class="hero">
      <div class="hero__copy">
        <h1>${escapeHtml(page.h1)}</h1>
        <p class="hero__intro">${escapeHtml(page.intro || page.description)}</p>
        ${renderContents(page)}
      </div>
      ${pageArt(page)}
    </section>
  `;
}

// 没有单独指定“下一步”按钮时按计算器类型给：地坪去彩砂和厚度，小件模具去配比，费用和换算回到用量
const NEXT_STEPS_BY_TYPE = {
  "garage-floor": [{ label: "Epoxy Flake Calculator", slug: "epoxy-flake-calculator" }, { label: "Epoxy Floor Thickness", slug: "epoxy-floor-thickness" }],
  mold: [{ label: "Resin to Hardener Ratio", slug: "epoxy-mixing-ratio-guide" }, { label: "Price Your Resin Pieces", slug: "resin-art-pricing-calculator" }],
  cost: [{ label: "Epoxy Kit Size Guide", slug: "epoxy-kit-size-guide" }, { label: "See Methodology", slug: "methodology" }],
  "area-cost": [{ label: "Epoxy Kit Size Guide", slug: "epoxy-kit-size-guide" }, { label: "See Methodology", slug: "methodology" }],
  converter: [{ label: "Epoxy Volume Calculator", slug: "epoxy-calculator" }, { label: "Epoxy Kit Size Guide", slug: "epoxy-kit-size-guide" }]
};
["coaster", "dice", "sphere", "cylinder", "cube"].forEach((type) => { NEXT_STEPS_BY_TYPE[type] = NEXT_STEPS_BY_TYPE.mold; });

function defaultNextSteps(page) {
  const locale = page.locale || "en";
  if (locale === "en" && NEXT_STEPS_BY_TYPE[page.calculatorType]) {
    return NEXT_STEPS_BY_TYPE[page.calculatorType].filter((link) => link.slug !== page.slug);
  }
  return [
    { label: uiText(page, "compareResinTypes", "Compare Resin Types"), slug: getLocalizedSlug("deep-pour-vs-table-top-epoxy", locale) },
    { label: uiText(page, "seeMethodology", "See Methodology"), slug: getLocalizedSlug("methodology", locale) }
  ];
}

// 结果清单：原来的统计卡片和对比卡片合成一张紧凑的标签/数值表，顺序按下单时最常看的排
function resultRows(page) {
  const t = (key) => plannerText(page.locale, key);
  if (page.calculatorType==="local-price") {
    const w=priceText(page.locale);
    return [[w.amount,"data-stat-raw"],[w.materials,"data-stat-cost"],[w.perMaterial,"data-compare-standard"],
      [w.work,"data-stat-split"],[w.preparation,"data-stat-layers"],[w.bidRate,"data-compare-conservative"],[w.gap,"data-compare-product"]];
  }
  if (page.calculatorType==="local-floor") {
    const w=floorText(page.locale);
    return [[w.area,"data-stat-raw"],[w.materials,"data-stat-cost"],[w.work,"data-stat-split"],[w.preparation,"data-stat-layers"],[w.perArea,"data-compare-standard"]];
  }
  if (page.calculatorType === "pricing") return [
    [t("directCost"),"data-stat-raw"],[t("laborCost"),"data-stat-split"],[t("sellingFees"),"data-stat-cost"],
    [t("profit"),"data-stat-layers"],[t("perPiece"),"data-compare-standard"],[t("marginPct"),"data-compare-product"]
  ];
  if (page.calculatorType === "flake" && page.locale && page.locale!=="en") return [
    ["kg · "+t("directArea"),"data-stat-raw"],["kg (min – max)","data-stat-split"],[toolText(page.locale,"Box or bag size (lb)"),"data-stat-layers"],[t("totalCost"),"data-stat-cost"]
  ];
  if (page.compactEstimate) return [[uiText(page, "rawVolume", "Raw volume"), "data-stat-raw"]];
  if (page.calculatorType === "mix-ratio") return [[uiText(page, "totalMixedBatch", "Total mixed batch"), "data-stat-raw"]];
  if (page.calculatorType === "film-thickness") {
    return [
      [page.statLabels?.raw || uiText(page, "totalDryBuild", "Total dry build"), "data-stat-raw"],
      [uiText(page, "dryFilmPerCoat", "Dry film per coat"), "data-compare-conservative"],
      [page.statLabels?.layers || uiText(page, "wetFilmPerCoat", "Wet film per coat"), "data-stat-layers"],
      [page.statLabels?.split || uiText(page, "coverageAtWetFilm", "Coverage at this wet film"), "data-stat-split"],
      [page.statLabels?.cost || uiText(page, "materialForFloor", "Material for the floor"), "data-stat-cost"],
      [uiText(page, "wetFilmFor10Mils", "Wet film for 10 dry mils"), "data-compare-product"]
    ];
  }
  if (page.calculatorType === "converter") {
    return [
      [page.statLabels?.raw || uiText(page, "sourceValue", "Source value"), "data-stat-raw"],
      [page.statLabels?.split || uiText(page, "equivalentVolume", "Equivalent volume"), "data-stat-split"],
      [page.statLabels?.layers || uiText(page, "useCase", "Use case"), "data-stat-layers"],
      [uiText(page, "nextStepEyebrow", "Next step"), "data-compare-product"]
    ];
  }
  const rows = [
    [page.statLabels?.raw || uiText(page, "rawVolume", "Raw volume"), "data-stat-raw"],
    [uiText(page, "conservative", "Conservative"), "data-compare-conservative"],
    [page.statLabels?.cost || uiText(page, "cost", "Projected cost"), "data-stat-cost"],
    [page.statLabels?.split || uiText(page, "split", "Part A / Part B"), "data-stat-split"],
    [page.statLabels?.layers || uiText(page, "layers", "Layer guidance"), "data-stat-layers"]
  ];
  if (!["pricing", "floor-cost", "floor-budget", "totalboat-kits", "converter", "flake", "film-thickness"].includes(page.calculatorType)) rows.push([t("kitCount"), "data-stat-kits"]);
  rows.push([uiText(page, "standard", "Standard"), "data-compare-standard"], [uiText(page, "productFit", "Product fit"), "data-compare-product"]);
  return rows;
}

function renderTaskLinks(links, heading) {
  if (!links?.length) return "";
  const label = heading ? `<span class="task-links__label">${escapeHtml(heading)}</span>` : "";
  const anchors = links.map(({ label, href, checkValues }) =>
    `<a href="${escapeHtml(href)}"${checkValues ? ` data-check-values="${escapeHtml(checkValues.join(","))}"` : ""}>${escapeHtml(label)}</a>`).join("");
  return `<div class="task-links${heading ? " task-links--labeled" : ""}">${label}${anchors}</div>`;
}

function renderCalculationTable(table, id, dataAttr) {
  return `<div class="calculation-table" ${dataAttr} hidden>
    <h3 id="${id}">${escapeHtml(table.title)}</h3>
    <div class="data-table-wrap" tabindex="0" role="region" aria-labelledby="${id}">
      <table class="data-table" aria-labelledby="${id}">
        <thead><tr>${table.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr></thead>
        <tbody data-clarity-mask="true"></tbody>
      </table>
    </div>
    <p class="table-note" data-calculation-note></p>
    ${dataAttr === "data-kit-table" ? `<p class="table-note"><a data-kit-source hidden>${escapeHtml(table.source)}</a></p>` : ""}
  </div>`;
}

function renderCalculator(page) {
  const formMarkup = configuredForm(page);
  const t = (key) => plannerText(page.locale, key);
  const labelKey = {pricing:"revenue",cost:"totalCost","area-cost":"areaCost","mix-ratio":"ratio"}[page.calculatorType];
  const resultLabel = labelKey ? plannerText(page.locale,labelKey) : page.resultEyebrow || uiText(page, "resultEyebrow", "Recommended order");
  const stickyLabel = labelKey ? resultLabel : uiText(page, "currentRecommendation", page.resultEyebrow || "Current recommendation");
  const tLabel = key => toolText(page.locale, key);
  const detail = {
    river: ["Lift and batch estimate","Lift","Thickness","Cavity volume","Mixing batches"],
    "deep-pour": ["Lift and batch estimate","Lift","Thickness","Cavity volume","Mixing batches"],
    countertop: ["Total coated area","Plan","Area"],
    "totalboat-kits": ["Plan","Plan","Kits to buy","Total mixed yield","Spare after allowance","Price"]
  }[page.calculatorType];
  const detailTable = page.calculationTable || (detail && {title:tLabel(detail[0]), headers:detail.slice(1).map(tLabel)});
  const pouring = page.calculatorType === "river" || page.calculatorType === "deep-pour";
  return `
    <section class="section workspace">
      <div class="calculator-shell">
        <div class="calculator-panel" id="calculator">
          <div class="section-heading section-heading--compact">
            <h2>${escapeHtml(uiText(page, "calculatorHeading", "Enter your measurements"))}</h2>
          </div>
          ${page.calculatorType === "floor-budget" ? "" : renderTaskLinks(page.taskLinks)}
          <details class="input-explanation"><summary>${escapeHtml(t("defaultNotice"))}</summary><p class="example-input-note">${escapeHtml(t("examples"))}</p></details>
          <form class="calculator-root" data-calculator-type="${escapeHtml(page.calculatorType)}" data-locale="${escapeHtml(page.locale || "en")}" data-number-locale="${escapeHtml(page.numberLocale || "en-US")}" data-currency="${escapeHtml(page.currency || "USD")}" data-price-unit="${escapeHtml(page.priceUnit || "gallon")}" novalidate>
            ${["floor-budget","river","countertop","floor-cost"].includes(page.calculatorType) ? `<div class="sample-actions"><a href="?${new URLSearchParams({ example: ({"floor-budget":"garage-basement",river:"segmented",countertop:"kitchen","floor-cost":"garage"})[page.calculatorType] })}#calculator">${escapeHtml(uiText(page, "reloadExample", "Reload worked example"))}</a></div>` : ""}
            ${formMarkup}
            <p class="field-note">${escapeHtml(page.note || uiText(page, "fieldNote", "Results update as you type. Use the breakdown to compare raw math, planning buffers, and the order-ready recommendation."))}</p>
            <p class="form-error" role="alert" aria-live="polite" data-form-error></p>
          </form>
          <noscript><p class="form-error">${escapeHtml(t("noScript"))}</p></noscript>
          ${page.compactEstimate ? "" : `<div class="sticky-summary" data-sticky-summary>
        <div>
          <p class="sticky-summary__label" data-primary-label="${escapeHtml(stickyLabel)}">${escapeHtml(stickyLabel)}</p>
          <strong data-sticky-primary>--</strong>
        </div>
        <p class="sticky-summary__cost" data-sticky-cost><span class="sticky-summary__cost-label">${escapeHtml(uiText(page, "estimatedCost", "Est. cost"))}</span><strong data-sticky-cost-value></strong></p>
        <a class="button button--small" href="#result-panel">${escapeHtml(uiText(page, "viewDetails", "View details"))}</a>
      </div>`}
        </div>
        <div class="result-panel" id="result-panel" data-result-panel data-clarity-mask="true">
          <div class="result-panel__hero" aria-live="polite" aria-atomic="true">
            <p class="eyebrow" data-primary-label="${escapeHtml(resultLabel)}">${escapeHtml(resultLabel)}</p>
            <div class="result-big" data-result-primary>--</div>
            <p class="result-caption" data-result-secondary>${escapeHtml(uiText(page, "resultFallback", "Start with the inputs to generate an order-ready estimate."))}</p>
            <div data-drawing hidden></div>
            <a class="plan-link" href="#material-plan" hidden data-compare-link></a>
            ${page.calculatorType==="floor-cost"?'<div class="sheet-links" hidden><button type="button" data-open-sheet="materials">Shopping list</button><button type="button" data-open-sheet="bids">Compare bids</button></div>':""}
          </div>
          <dl class="result-list" aria-label="${escapeHtml(page.compareLabel || uiText(page, "compareEyebrow", "Compare Scenarios"))}">
            ${resultRows(page).map(([label, attr]) => `<div class="result-row"><dt>${escapeHtml(label)}</dt><dd ${attr}>--</dd></div>`).join("")}
          </dl>
          ${["floor-budget","mix-ratio","coating","local-floor","local-price"].includes(page.calculatorType) ? `<div class="scope" hidden data-scope><h3></h3><p></p><div class="sample-actions"></div><button type="button" class="button button--ghost" data-scope-export>${page.calculatorType==="local-price" ? priceText(page.locale).download : page.calculatorType==="local-floor" ? floorText(page.locale).download : page.calculatorType==="coating" ? stockText(page.locale).download : toolText(page.locale,"Export")} CSV ↓</button></div>` : ""}
          ${page.compactEstimate ? `<a class="button button--ghost" id="next-step" data-full-volume-link href="${hrefFor(getLocalizedSlug("epoxy-calculator", page.locale || "en"))}#calculator">${escapeHtml(uiText(page, "continueEstimate", "Continue with this estimate"))}</a>` : ""}
        </div>
        ${page.compactEstimate ? "" : `<div class="result-why">
          <div class="section-heading section-heading--compact">
            <p class="eyebrow">${escapeHtml(uiText(page, "whyChangedEyebrow", "Calculation"))}</p>
            <h3>${escapeHtml(uiText(page, "whyChangedHeading", "How it adds up"))}</h3>
          </div>
          <ul class="stack-list" data-breakdown-list>
            <li>${escapeHtml(uiText(page, "breakdownFallback", "Enter the form values to see raw volume, buffer, and recommendation."))}</li>
          </ul>
        </div>`}
      </div>
      <div id="material-plan" data-material-plan data-clarity-mask="true" hidden></div>
      ${detailTable ? renderCalculationTable(detailTable, "calculation-table-title", "data-calculation-table") : ""}
      ${pouring ? `${renderCalculationTable({ source: uiText(page, "brandDataLink", "Manufacturer kit sizes"), title: uiText(page, "wholeKitOptions", "Whole-kit purchase options"), headers: [uiText(page, "kitHeaderYield", "Mixed yield per kit"), uiText(page, "kitHeaderCount", "Kits to buy"), uiText(page, "kitHeaderTotal", "Total mixed yield"), uiText(page, "kitHeaderSpare", "Spare after allowance")] }, "kit-table-title", "data-kit-table")}
      <button class="button button--ghost pour-plan-download" type="button" data-download-pour-plan hidden>${escapeHtml(uiText(page, "downloadPlanCsv", "Download plan (CSV)"))}</button>` : ""}
      ${page.compactEstimate ? "" : `<div class="buy-box" id="next-step">
        <div class="buy-box__copy">
          <div class="section-heading section-heading--compact">
            <p class="eyebrow">${escapeHtml(uiText(page, "nextStepEyebrow", "Next Step"))}</p>
            <h3 data-product-heading>${escapeHtml(uiText(page, "nextStepHeading", "Match the result to the right resin class"))}</h3>
          </div>
          <p data-product-copy>${escapeHtml(uiText(page, "nextStepCopy", "Use the estimate to narrow the resin class first. Then confirm product limits, cure behavior, and measurement assumptions before you make a buying decision."))}</p>
        </div>
        <div class="button-row">
          ${(page.nextStepLinks || defaultNextSteps(page)).map((link, index) => `<a class="button${index ? " button--ghost" : ""}" href="${hrefFor(link.slug)}"${link.carryArea ? ' data-carry-floor-area' : ''}>${escapeHtml(link.label)}</a>`).join("")}
        </div>
      </div>`}
    </section>
  `;
}

function renderChapters(page) {
  const chapters = (page.sections || []).map((section,index) => {
    const wide = section.table?.headers.length >= 5;
    const body = section.body ? `<p class="lead">${richText(section.body)}</p>` : "";
    return `<section class="section chapter${wide ? " chapter--wide" : ""}" id="${escapeHtml(sectionId(section,index))}">
      <div class="section-heading">
        <h2>${escapeHtml(section.title)}</h2>
        ${!wide && section.table ? body : ""}
      </div>
      <div class="chapter-body">
        ${!wide && section.table ? "" : body}
        ${section.cards?.length ? "" : renderTaskLinks(section.actions)}
        ${section.points?.length ? `<ul class="bullet-list">${section.points.map(point=>`<li>${richText(point)}</li>`).join("")}</ul>` : ""}
        ${renderTable(section.table)}
        ${renderSourceLinks(section.links)}
        ${renderLinkDirectory(section.cards)}
        ${section.cards?.length ? renderTaskLinks(section.actions, section.actionsLabel) : ""}
        ${section.faqs ? renderFaqs(section.faqs, page) : ""}
        ${section.contactEmail ? `<p><a class="text-link" href="mailto:${escapeHtml(section.contactEmail)}">${escapeHtml(section.contactEmail)}</a></p>` : ""}
      </div>
    </section>`;
  });
  if (page.embeddedCalculator?.calculatorType === "mix-ratio") {
    const charts = chapters.splice(0,2);
    return `<div class="paired-charts">${charts.join("")}</div>` + chapters.join("");
  }
  return chapters.join("");
}

function renderAdvice(page) {
  const blocks = [
    renderBullets(uiText(page,"whyTitle","What this calculator covers"),page.bullets),
    renderBullets(uiText(page,"howToTitle","How to measure"),page.howTo),
    renderBullets(uiText(page,"mistakesTitle","Common mistakes"),page.mistakes),
    renderBullets(uiText(page,"checklistTitle","Before you buy"),page.checklist)
  ].filter(Boolean);
  return blocks.length ? `<div class="section advice">${blocks.join("")}</div>` : "";
}

// 引用的外部来源：标题链接到原文，后面跟更新日期等说明
function renderSourceLinks(links) {
  if (!links?.length) return "";
  return `
    <ul class="bullet-list source-list">
      ${links.map((link) => `<li><a class="text-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener">${escapeHtml(link.label)}</a>${link.note ? ` (${escapeHtml(link.note)})` : ""}</li>`).join("")}
    </ul>
  `;
}

function jsonLd(page, { site, urlForPath }) {
  const graph = [];
  const currentUrl = urlForPath(page.slug);

  graph.push({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    url: site.origin + "/",
    logo: site.origin + "/assets/apple-touch-icon.png"
  });

  graph.push({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.h1,
    description: page.description,
    url: currentUrl,
    isPartOf: {
      "@type": "WebSite",
      name: site.name,
      url: site.origin + "/"
    }
  });

  const homeUrl = urlForPath(page.localeRootSlug || "");
  const guidesUrl = urlForPath(getLocalizedSlug("guides", page.locale || "en"));
  if (homeUrl !== currentUrl) graph.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: uiText(page, "home", "Home"), item: homeUrl },
      ...(page.pageType === "guide"
        ? [
            { "@type": "ListItem", position: 2, name: categoryLabel(page), item: guidesUrl },
            { "@type": "ListItem", position: 3, name: page.h1, item: currentUrl }
          ]
        : [{ "@type": "ListItem", position: 2, name: page.h1, item: currentUrl }])
    ]
  });

  if (page.pageType === "guide") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      dateModified: page.lastmod,
      ...(page.publishedOn ? { datePublished: page.publishedOn } : {}),
      description: page.description,
      author: {
        "@type": "Organization",
        name: site.name
      },
      publisher: {
        "@type": "Organization",
        name: site.name
      },
      mainEntityOfPage: currentUrl
    });
  }

  if (page.slug === "") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      alternateName: site.shortName,
      url: site.origin + "/",
      description: site.description,
    });
  }

  if (page.faq?.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: plainText(item.a)
        }
      }))
    });
  }

  return graph.map((item) => `<script type="application/ld+json">${JSON.stringify(item).replaceAll("<", "\\u003c")}</script>`).join("\n");
}

// 可嵌入版计算器：给其他网站用 iframe 引用，iframe 外附一行品牌链接
export const EMBEDS = [
  {
    slug: "embed/garage-floor-cost",
    pageSlug: "garage-floor-epoxy-calculator",
    title: "Epoxy Garage Floor Cost Calculator",
    height: 820
  }
];

export function embedSnippet(embed, site) {
  const src = `${site.origin}/${embed.slug}/`;
  const pageUrl = `${site.origin}/${embed.pageSlug}/`;
  return `<iframe src="${src}" title="${embed.title}" width="100%" height="${embed.height}" style="border:0;max-width:720px;display:block;" loading="lazy" data-epoxyplanner-embed></iframe>
<p style="font-size:14px;margin:6px 0 0;">${embed.title} by <a href="${pageUrl}" rel="nofollow">EpoxyPlanner</a></p>
<script>window.addEventListener("message",function(e){if(e.origin!=="${site.origin}"||!e.data||!e.data.epoxyplannerHeight)return;document.querySelectorAll("iframe[data-epoxyplanner-embed]").forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.epoxyplannerHeight+"px";});});</script>`;
}

function renderEmbedPromo(page, site) {
  const embed = EMBEDS.find((item) => item.pageSlug === page.slug);
  if (!embed || (page.locale && page.locale !== "en")) return "";
  return `
    <details class="section embed-promo" id="embed">
      <summary>Add this calculator to your website</summary>
      <p>Contractors, flooring blogs, and home improvement sites can embed this cost calculator for free. Paste the code into any page that accepts HTML. It updates automatically when we revise the price ranges, and it carries no ads.</p>
      <label class="field embed-promo__code">
        <span>Embed code</span>
        <textarea readonly rows="6" data-embed-code>${escapeHtml(embedSnippet(embed, site))}</textarea>
      </label>
      <div class="button-row">
        <button class="button" type="button" data-copy-embed>Copy embed code</button>
        <a class="button button--ghost" href="/${embed.slug}/" target="_blank" rel="noopener">Preview the widget</a>
      </div>
    </details>
  `;
}

export function renderEmbedPage(embed, context) {
  const { site, pageMap } = context;
  const page = pageMap.get(embed.pageSlug);
  const pageUrl = `${site.origin}/${embed.pageSlug}/`;
  const formMarkup = localizeFormMarkup(FORM_TEMPLATES[page.calculatorType]({ page }), page);
  const stat = (key, fallback, attr) => `
            <article class="stat-card">
              <p>${escapeHtml(page.statLabels?.[key] || fallback)}</p>
              <strong ${attr}>--</strong>
            </article>`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, follow" />
    <title>${escapeHtml(embed.title)} | ${escapeHtml(site.shortName)}</title>
    <link rel="canonical" href="${escapeHtml(pageUrl)}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/assets/site.css" />
    ${pvuvScript}
  </head>
  <body class="embed-body" data-page-type="embed">
    <main class="embed-shell">
      <div class="calculator-shell">
        <div class="calculator-panel">
          <h1 class="embed-title">${escapeHtml(embed.title)}</h1>
          <form class="calculator-root" data-calculator-type="${escapeHtml(page.calculatorType)}" data-locale="en" data-number-locale="en-US" data-currency="USD" data-price-unit="gallon" novalidate>
            ${formMarkup}
            <p class="form-error" role="alert" aria-live="polite" data-form-error></p>
          </form>
        </div>
        <div class="result-panel" data-result-panel>
          <div class="result-panel__hero">
            <p class="eyebrow">${escapeHtml(page.resultEyebrow || "Estimated cost")}</p>
            <div class="result-big" data-result-primary>--</div>
            <p class="result-caption" data-result-secondary>${escapeHtml(page.ui?.resultFallback || "")}</p>
          </div>
          <div class="stat-grid">
            ${stat("raw", "Price per sq ft", "data-stat-raw")}
            ${stat("split", "Coating", "data-stat-split")}
            ${stat("cost", "Prep & repairs", "data-stat-cost")}
            ${stat("layers", "DIY vs pro", "data-stat-layers")}
          </div>
          <div class="result-panel__why">
            <h2 class="embed-subtitle">${escapeHtml(page.ui?.whyChangedHeading || "What makes up the estimate")}</h2>
            <ul class="stack-list" data-breakdown-list>
              <li>${escapeHtml(page.ui?.breakdownFallback || "")}</li>
            </ul>
          </div>
        </div>
      </div>
      <p class="embed-credit">${escapeHtml(page.note || "")} <a href="${escapeHtml(pageUrl)}" target="_blank" rel="noopener">Full calculator, sources</a>, <a href="${escapeHtml(`${site.origin}/`)}" target="_blank" rel="noopener">and methodology at EpoxyPlanner →</a></p>
    </main>
    <script type="module" src="/assets/calculator.js"></script>
    <script>
      // 把内容高度告诉外层页面，嵌入代码据此自动调整 iframe 高度
      (function () {
        if (window.parent === window) return;
        var last = 0;
        function report() {
          var height = Math.ceil(document.documentElement.scrollHeight);
          if (height === last) return;
          last = height;
          window.parent.postMessage({ epoxyplannerHeight: height }, "*");
        }
        new ResizeObserver(report).observe(document.body);
        window.addEventListener("load", report);
      })();
    </script>
  </body>
</html>`;
}

function renderPageBody(page, context) {
  const { pageMap, site } = context;

  if ((page.slug === "" || page.isLocaleHome) && page.quickCalculator) {
    const directories = (page.sections || []).filter(section =>
      ["Choose your project", "Calculators for molds and small pieces"].includes(section.title));
    const chooser = directories.map(section => `<details class="project-help">
      <summary>${escapeHtml(section.title)}</summary>
      <p>${richText(section.body)}</p>
      ${renderLinkDirectory(section.cards)}
    </details>`).join("");
    const languages = [...pageMap.values()].filter(p => p.locale && p.locale !== "en" && p.locale !== (page.locale || "en") && (p.canonicalKey === "epoxy-coverage-calculator" || (!p.canonicalKey && p.calculatorType === "coating")));
    return instantHome(page, escapeHtml, chooser, languages) + renderCheck(page.slug, page);
  }

  if (page.slug === "guides" || page.canonicalKey === "guides") return renderHero(page) + renderLibrary(page,escapeHtml);
  const calculator = page.pageType === "calculator" ? page : page.embeddedCalculator || page.quickCalculator;
  return [
    renderHero(page),
    calculator ? renderCalculator({ ...page, ...calculator }) : "",
    renderCheck(page.slug, page),
    page.pageType !== "info" ? renderReference(page,page.pageType === "guide") : renderVisual(page.visual),
    renderGuideSheet(page, escapeHtml),
    renderChapters(page),
    page.pageType === "calculator" ? renderAdvice(page) : "",
    renderFaqs(page.faq,page),
    renderEmbedPromo(page,site),
    renderRelated(page,pageMap)
  ].join("");
}

function renderSiteSearch(page, searchIndexUrl) {
  if (!searchIndexUrl) return "";
  const { label, placeholder = label, retry } = siteSearchCopy(page.locale);
  return `
    <div class="site-search" data-site-search="${escapeHtml(searchIndexUrl)}" hidden>
      <button class="site-search__toggle" type="button" aria-label="${escapeHtml(label)}" aria-expanded="false" aria-controls="site-search-panel" data-search-toggle>
        <span class="site-search__icon" aria-hidden="true"></span>
      </button>
      <div class="site-search__panel" id="site-search-panel">
        <form class="site-search__form" role="search" aria-label="${escapeHtml(label)}">
          <span class="site-search__icon" aria-hidden="true"></span>
          <input type="search" aria-label="${escapeHtml(label)}" aria-controls="site-search-results" placeholder="${escapeHtml(placeholder)}" maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" />
        </form>
        <div class="site-search__results" id="site-search-results" data-search-results hidden>
          <p class="site-search__message" data-search-message hidden></p>
          <ul class="site-search__list" role="list"></ul>
          <button type="button" class="site-search__retry" data-search-retry hidden>${escapeHtml(retry)}</button>
        </div>
      </div>
      <span class="site-search__announcer" role="status"></span>
    </div>
  `;
}

function renderHeader(site, page = {}, searchIndexUrl, publishedSlugs = null) {
  return `
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" href="${hrefFor(page.localeRootSlug || "")}">
          <span class="brand__mark"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 32" aria-hidden="true"><path fill="currentColor" d="M0 15 13 2h29L29 15zM0 30l13-13h29L29 30z"/></svg></span>
          <span class="brand__copy">
            <strong>${escapeHtml(site.shortName)}</strong>
            <small>${escapeHtml(page.brandTagline || LOCALE_META[page.locale]?.brandTagline || "Precision resin planning")}</small>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${escapeHtml(uiText(page, "menu", "Menu"))}" data-nav-toggle>
          <span class="nav-toggle__icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span class="nav-toggle__text">${escapeHtml(uiText(page, "menu", "Menu"))}</span>
        </button>
        ${renderNavigation(page, escapeHtml, publishedSlugs)}
        ${renderSiteSearch(page, searchIndexUrl)}
        ${renderLanguageSwitcher(site, page)}
      </div>
    </header>
  `;
}

const languageSwitchLabels = {
  en: "Languages",
  de: "Sprachen",
  fr: "Langues",
  "pt-BR": "Idiomas",
  es: "Idiomas",
  it: "Lingue"
};

function languageTargetSlug(page, item) {
  if (item.hreflang === (page.locale || "en")) return page.slug || item.slug;
  if (page.alternates?.[item.hreflang]) return page.alternates[item.hreflang];
  if ((page.canonicalKey ?? page.slug) === "faq") return getLocalizedSlug("faq", item.hreflang);
  return item.slug;
}

function currentLanguageItem(site, page = {}) {
  const currentLocale = page.locale || "en";
  return (site.languageNav || []).find((item) => item.hreflang === currentLocale) || {
    label: "English",
    shortLabel: "EN",
    hreflang: "en",
    slug: "",
    flag: "🇺🇸"
  };
}

function renderLanguageSwitcher(site, page = {}) {
  const items = site.languageNav || [];
  if (!items.length) return "";
  const currentLocale = page.locale || "en";
  const label = uiText(page, "languages", languageSwitchLabels[currentLocale] || "Languages");
  const currentItem = currentLanguageItem(site, page);
  const [language, region] = currentItem.shortLabel.split("-");
  return `
    <details class="language-switcher">
      <summary aria-label="${escapeHtml(`${label}: ${currentItem.label}`)}">
        <span class="language-switcher__code">${escapeHtml(language)}${region ? `<span class="language-switcher__region">-${escapeHtml(region)}</span>` : ""}</span>
      </summary>
      <div class="language-menu" role="list">
        ${items.map((item) => `
          <a href="${hrefFor(languageTargetSlug(page, item))}" hreflang="${escapeHtml(item.hreflang)}" lang="${escapeHtml(item.hreflang)}" role="listitem"${item.hreflang === currentLocale ? ` aria-current="page"` : ""}>
            <span class="language-menu__name">${escapeHtml(item.label)}</span>
          </a>
        `).join("")}
      </div>
    </details>
  `;
}

function renderFooter(site, page = {}, publishedSlugs = null) {
  const locale = page.locale || "en";
  const footerItems = page.footerNav || site.footerNav.map((item) => {
    if (locale === "en") return item;
    const resolved = resolveLocaleTarget(item.slug, locale, publishedSlugs);
    const localLabel = getUiLocale(locale).footerLabels?.[item.slug] || item.label;
    return { slug: resolved.slug, label: resolved.isLocal ? localLabel : `${localLabel} (EN)` };
  });
  const privacyTarget = resolveLocaleTarget("privacy", locale, publishedSlugs);
  const termsTarget = resolveLocaleTarget("terms", locale, publishedSlugs);
  const privacyLabel = privacyTarget.isLocal && locale !== "en" ? getUiLocale(locale).privacy : uiText(page, "privacy", "Privacy");
  const termsLabel = termsTarget.isLocal && locale !== "en" ? getUiLocale(locale).terms : uiText(page, "terms", "Terms");
  return `
    <footer class="site-footer">
      <div class="site-footer__grid">
        <div class="site-footer__top">
          <a class="footer-brand" href="${hrefFor(page.localeRootSlug || "")}">
            <span class="footer-brand__mark"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 32" aria-hidden="true"><path fill="#1045fa" d="M0 15 13 2h29L29 15zM0 30l13-13h29L29 30z"/></svg></span>
            <span class="footer-brand__copy">
              <strong>${escapeHtml(site.shortName)}</strong>
              <small>${escapeHtml(page.brandTagline || LOCALE_META[locale]?.brandTagline || "Precision resin planning")}</small>
            </span>
          </a>
          <nav class="footer-links">
            ${footerItems.map((item) => `<a href="${hrefFor(item.slug)}">${escapeHtml(item.label)}</a>`).join("")}
          </nav>
        </div>
        <div class="site-footer__bottom">
          <p class="footer-copy">&copy; ${new Date().getFullYear()} ${escapeHtml(site.name)}. ${escapeHtml(uiText(page, "allRightsReserved", "All rights reserved."))}</p>
          <nav class="footer-legal">
            <a href="${hrefFor(privacyTarget.slug)}">${escapeHtml(privacyLabel)}</a>
            <a href="${hrefFor(termsTarget.slug)}">${escapeHtml(termsLabel)}</a>
            <button type="button" class="footer-legal__button" data-cookie-open>${escapeHtml(uiText(page, "privacyChoices", "Privacy choices"))}</button>
          </nav>
        </div>
      </div>
    </footer>
  `;
}

function renderClarityChoice(page, publishedSlugs, inline = false) {
  const locale = page.locale || "en";
  const copy = clarityCopy[locale];
  const policy = hrefFor(resolveLocaleTarget("privacy", locale, publishedSlugs).slug);
  return `<div class="replay-choice${inline ? " replay-choice--inline" : ""}" data-nosnippet>
    <p><span data-limited-notice hidden>${escapeHtml(copy.limited)} </span>${escapeHtml(copy.question)} ${inline ? `<a href="${policy}">${escapeHtml(getUiLocale(locale).privacy)}</a>` : ""}</p>
    <div>
      <button type="button" data-replay="granted" aria-pressed="false">${copy.allow}</button>
      <button type="button" data-replay="denied" aria-pressed="false">${copy.decline}</button>
    </div>
  </div>`;
}

function renderPrivacyUi(page = {}, publishedSlugs = null) {
  const locale = page.locale || "en";
  const closeLabel = uiText(page, "privacyModalClose", "Close privacy choices");
  const privacyTarget = resolveLocaleTarget("privacy", locale, publishedSlugs);
  const policyLabel = privacyTarget.isLocal && locale !== "en" ? getUiLocale(locale).privacyModalPolicy : uiText(page, "privacyModalPolicy", "Privacy Policy");
  const disclosureText = page?.ui?.privacyModalDisclosure || (locale !== "en" ? getUiLocale(locale).privacyModalDisclosure : "");
  const disclosure = disclosureText
    ? `<p class="cookie-modal__disclosure">${escapeHtml(disclosureText)} <a href="${hrefFor(getLocalizedSlug("epoxy-calculator", locale))}#privacy-choices">${escapeHtml(getUiLocale(locale).privacyFallback)}</a></p>`
    : `<p class="cookie-modal__disclosure">If site consent controls are unavailable on this page, visit a <a href="/epoxy-calculator/#privacy-choices">calculator page's privacy choices</a>. Availability depends on your region and Google's message. You can also review <a href="https://optout.aboutads.info/" target="_blank" rel="noreferrer">industry advertising opt-outs</a>.</p>`;
  return `
    <div class="cookie-modal" id="privacy-choices" data-cookie-modal hidden>
      <button class="cookie-modal__backdrop" type="button" aria-label="${escapeHtml(closeLabel)}" data-cookie-close></button>
      <section class="cookie-modal__panel" role="dialog" aria-modal="true" aria-labelledby="privacy-choices-title" tabindex="-1">
        <div class="cookie-modal__head">
          <div>
            <p class="eyebrow">${escapeHtml(uiText(page, "privacyModalEyebrow", "Privacy choices"))}</p>
            <h2 id="privacy-choices-title">${escapeHtml(uiText(page, "privacyModalTitle", "Manage advertising privacy"))}</h2>
          </div>
          <button class="cookie-modal__close" type="button" aria-label="${escapeHtml(closeLabel)}" data-cookie-close>&times;</button>
        </div>
        <p class="cookie-modal__intro">${escapeHtml(uiText(page, "privacyModalIntro", "Where a Google consent message applies, you can reopen it to review providers and change or withdraw your site advertising choices. Google Ads Settings also lets you manage personalized Google advertising."))}</p>
        <div class="button-row cookie-modal__actions">
          <button class="button" type="button" data-google-privacy hidden>${escapeHtml(uiText(page, "privacyModalChange", "Change site advertising consent"))}</button>
          <a class="button button--quiet" href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">${escapeHtml(uiText(page, "privacyModalAdsSettings", "Google Ads Settings"))}</a>
          <a class="button button--ghost" href="${hrefFor(privacyTarget.slug)}">${escapeHtml(policyLabel)}</a>
        </div>
        ${disclosure}
        ${renderClarityChoice(page, publishedSlugs)}
      </section>
    </div>
  `;
}

function renderAlternateLinks(page, { urlForPath }) {
  if (page.indexable === false) return "";
  const alternates = page.alternates || {
    [page.locale || "en"]: page.slug,
    "x-default": page.slug
  };

  return Object.entries(alternates)
    .map(([hreflang, slug]) => `<link rel="alternate" href="${escapeHtml(urlForPath(slug))}" hreflang="${escapeHtml(hreflang)}" />`)
    .join("\n    ");
}

export function renderPage(page, context) {
  const { site, urlForPath, searchIndexUrl, pageMap } = context;
  const publishedSlugs = pageMap ? new Set(pageMap.keys()) : null;
  const canonical = urlForPath(page.slug);
  const pageTitle = `${page.title} | ${site.shortName}`;
  const pageBody = renderPageBody(page, context);
  const hasCheck = pageBody.includes('id="project-check"');
  const calculatorScript = (page.slug === "" || page.isLocaleHome) && page.quickCalculator
    ? '<script type="module" src="/assets/instant.js"></script>'
    : page.pageType === "calculator" || page.quickCalculator || page.embeddedCalculator
      ? '<script type="module" src="/assets/calculator.js"></script>' : "";
  const robots = page.indexable === false ? "noindex, follow" : "index, follow";
  const methodologyTarget = resolveLocaleTarget("methodology", page.locale || "en", publishedSlugs);

  return `<!DOCTYPE html>
<html lang="${escapeHtml(page.htmlLang || "en")}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="robots" content="${robots}" />
    <meta name="author" content="${escapeHtml(site.name)}" />
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    ${renderAlternateLinks(page, context)}
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:type" content="${page.pageType === "guide" ? "article" : "website"}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:image" content="${site.origin}/assets/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${site.origin}/assets/og-image.png" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
    <link rel="stylesheet" href="/assets/site.css" />
    ${page.allowAds !== false && (page.canonicalKey ?? page.slug) !== "epoxy-resin-calculators-by-brand" && (["calculator", "guide"].includes(page.pageType) || page.slug === "" || page.isLocaleHome) ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3562784107542460" crossorigin="anonymous"></script>' : ""}
    ${hasCheck || page.slug==="epoxy-resin-calculators-by-brand" || pageBody.includes('id="label-library"') ? '<link rel="stylesheet" href="/assets/checks.css" />' : ""}
    ${pvuvScript}
    <script>
      // Decide before first paint. A choice never moves surrounding content or ads.
      if (location.origin === "https://epoxyplanner.com" && window === window.top) {
        try {
          const choice = localStorage.getItem("epoxy.replay.v1");
          if (!navigator.globalPrivacyControl && navigator.doNotTrack !== "1") {
            document.documentElement.dataset.replay = ["granted", "denied"].includes(choice) ? choice : "ask";
          }
        } catch {}
      }
    </script>
    <script type="module" src="/assets/clarity.js"></script>
    ${jsonLd(page, context)}
  </head>
  <body data-page-type="${escapeHtml(page.pageType)}" data-page-slug="${escapeHtml(page.slug)}" data-locale="${escapeHtml(page.locale || "en")}" data-has-calculator="${Boolean(page.pageType === "calculator" || page.quickCalculator || page.embeddedCalculator)}">
    <a class="skip-link" href="#main-content">${escapeHtml(plannerText(page.locale, "skip"))}</a>
    ${renderHeader(site, page, searchIndexUrl, publishedSlugs)}
    <main class="page-shell page-shell--compact" id="main-content">
      ${pageBody}
      ${page.reviewedOn ? `<p class="review-note">${escapeHtml(plannerText(page.locale, "updated"))} <time datetime="${escapeHtml(page.reviewedOn)}">${escapeHtml(new Intl.DateTimeFormat(page.numberLocale || "en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${page.reviewedOn}T00:00:00Z`)))}</time> · <a href="${hrefFor(methodologyTarget.slug)}">${escapeHtml(plannerText(page.locale, "revision"))}</a></p>` : ""}
    </main>
    ${renderClarityChoice(page, publishedSlugs, true)}
    ${renderFooter(site, page, publishedSlugs)}
    ${renderPrivacyUi(page, publishedSlugs)}
    <script type="module" src="/assets/site.js"></script>
    ${page.visual ? '<script type="module" src="/assets/diagram-viewer.js"></script>' : ""}
    ${searchIndexUrl ? '<script type="module" src="/assets/site-search.js"></script>' : ""}
    ${hasCheck ? '<script type="module" src="/assets/project-check.js"></script>' : ""}
    ${pageBody.includes('data-sheet=') ? '<script type="module" src="/assets/guide-sheet.js"></script>' : ""}
    ${calculatorScript}
  </body>
</html>`;
}

export function renderNotFound(site, searchIndexUrl, locale = "en", publishedSlugs = null) {
  const meta = LOCALE_META[locale] || LOCALE_META.en;
  const ui = getUiLocale(locale);
  const nf = ui.notFound;
  const rootSlug = resolveLocaleTarget("", locale, publishedSlugs).slug;
  const guidesSlug = resolveLocaleTarget("guides", locale, publishedSlugs).slug;
  const canonicalPath = meta.prefix ? `${meta.prefix}/404.html` : "404.html";
  const pageStub = { locale, htmlLang: meta.htmlLang, localeRootSlug: rootSlug, brandTagline: meta.brandTagline, ui };
  const title = `${nf.title} | ${site.shortName}`;
  return `<!DOCTYPE html>
<html lang="${escapeHtml(meta.htmlLang)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, follow" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(nf.description)}" />
    <link rel="canonical" href="${site.origin}/${canonicalPath}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/assets/site.css" />
    ${pvuvScript}
  </head>
  <body data-page-type="error" data-page-slug="404" data-locale="${escapeHtml(locale)}">
    ${renderHeader(site, pageStub, searchIndexUrl, publishedSlugs)}
    <main class="page-shell">
      <section class="hero">
        <div class="hero__copy">
          <h1>${escapeHtml(nf.h1)}</h1>
          <p class="hero__intro">${escapeHtml(nf.intro)} <a href="${hrefFor(guidesSlug)}">${escapeHtml(nf.guidesLinkText)}</a>.</p>
        </div>
        ${pageArt({ pageType: "info", slug: "404" })}
      </section>
      <ul class="link-directory">
        ${nf.links.map((item) => {
          const target = resolveLocaleTarget(item.key, locale, publishedSlugs).slug;
          return `<li><a href="${hrefFor(target)}">${escapeHtml(item.title)}<span>${escapeHtml(item.desc)}</span></a></li>`;
        }).join("\n        ")}
      </ul>
    </main>
    ${renderFooter(site, pageStub, publishedSlugs)}
    <script type="module" src="/assets/site.js"></script>
    ${searchIndexUrl ? '<script type="module" src="/assets/site-search.js"></script>' : ""}
  </body>
</html>`;
}

export function renderRobots(site) {
  return `User-agent: *
Allow: /

Sitemap: ${site.origin}/sitemap-index.xml
`;
}

export function renderSitemapSection(pages, site) {
  const urls = pages
    .filter((page) => page.indexable !== false && page.includeInSitemap !== false)
    .map((page) => {
      const href = page.slug ? `${site.origin}/${page.slug}/` : `${site.origin}/`;
      const lastmod = page.lastmod || "2026-04-04";
      let priority = "0.8";
      let changefreq = "weekly";
      if (page.slug === "") {
        priority = "1.0";
        changefreq = "daily";
      } else if (page.pageType === "calculator" || page.pageType === "guide") {
        priority = "0.9";
        changefreq = "weekly";
      }
      return `<url><loc>${href}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

export function renderSitemapIndex(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <sitemap><loc>${url}</loc></sitemap>`).join("\n")}
</sitemapindex>`;
}
