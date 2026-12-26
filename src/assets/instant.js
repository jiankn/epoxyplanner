import { plannerText } from "./planner-text.js";
import { formatNumber, roundForInput } from "./number-format.js";

const CM_PER_INCH = 2.54;
const L_PER_US_GALLON = 3.785411784;

// Older links and the US floor planner express coverage per US gallon.
const perLiter = data => data.unit === "metric" && data.rateBasis === "liter";
export function computeInstant(data) {
  const {locale="en", numberLocale="en-US", shape, unit} = data;
  const metric = unit === "metric";
  const value = (key, allowZero=false) => {
    const n = Number(data[key]);
    const field = data.fieldLabels?.[key] || key;
    const fail = kind => { throw new Error(plannerText(locale,kind,{field})); };
    if (!Number.isFinite(n) || data[key]==="" || n<0 || (!allowZero && !n)) fail(allowZero ? "invalidNumber" : "positive");
    if (key === "coats" && !Number.isSafeInteger(n)) fail("invalidCount");
    if (key === "wastePct" && n>100) fail("invalidPercent");
    return n;
  };
  let rawLiters, floorAreaSqFt;
  if (shape==="floor") {
    const area = value("length") * value("width");
    floorAreaSqFt = metric ? area / 0.3048 ** 2 : area;
    rawLiters = area * value("coats") / value("coverageRate") * (perLiter(data) ? 1 : L_PER_US_GALLON);
  } else {
    const area = shape==="round" ? Math.PI*(value("diameter")/2)**2 : value("length")*value("width");
    rawLiters = area * value(shape==="round" ? "depthRound" : "depth") * (metric ? 1 : CM_PER_INCH ** 3) / 1000;
  }
  const recommendedLiters = rawLiters * (1+value("wastePct",true)/100);
  if (!(recommendedLiters>0) || !Number.isFinite(recommendedLiters) || (shape==="floor" && !Number.isFinite(floorAreaSqFt))) {
    throw new Error(plannerText(locale,"positive",{field:plannerText(locale,"quantity")}));
  }
  const display = liters => {
    const ml = liters * 1000;
    if (ml < 1000) return formatNumber(ml,ml<0.1?4:2,numberLocale)+" mL";
    return metric ? formatNumber(liters,2,numberLocale)+" L" : formatNumber(liters/L_PER_US_GALLON,2,numberLocale)+" gal";
  };
  return {rawLiters,recommendedLiters,floorAreaSqFt,primary:display(recommendedLiters),rawText:display(rawLiters)};
}

export function updateQuickLink(root,result,data) {
  const volumeLink = root.querySelector("[data-full-volume-link]");
  if (volumeLink) {
    volumeLink.hidden = !result.primary;
    if (result.primary && data.shape === "floor") {
      const query = new URLSearchParams({ from: "quick", unit: data.unit });
      if (perLiter(data)) query.set("rateBasis", "liter");
      for (const key of ["length", "width", "coverageRate", "coats", "wastePct"]) query.set(key, data[key]);
      const floorBase = volumeLink.dataset.floorTarget || "/epoxy-floor-coverage-calculator/";
      volumeLink.href = `${floorBase}#quick=${query}`;
    } else if (result.primary) {
      const query = new URLSearchParams({ from: "quick", unit: data.unit, shape: data.shape, wastePct: data.wastePct });
      const dimensions = data.shape === "round" ? ["diameter", "depthRound"] : ["length", "width", "depth"];
      for (const name of dimensions) query.set(name, data[name]);
      const volumeBase = volumeLink.dataset.volumeTarget || "/epoxy-calculator/";
      volumeLink.href = `${volumeBase}#quick=${query}`;
    }
  }
}

function compute(form) {
  const data = {...form.dataset,...Object.fromEntries(new FormData(form)),fieldLabels:{}};
  for (const input of form.querySelectorAll("input:enabled")) {
    data.fieldLabels[input.name] = input.closest("label").firstChild.textContent.trim();
  }
  const error = form.querySelector("[data-form-error]");
  let result;
  try {
    result = computeInstant(data);
    error.textContent="";
  } catch (e) {
    error.textContent=e.message;
  }
  form.querySelector("[data-result-primary]").textContent=result?.primary || "–";
  updateQuickLink(form,result || {},data);
  form.dispatchEvent(new CustomEvent("estimate",{detail:result && {type:"instant",result,data}}));
}

function initInstant(form) {
  const field = name => form.elements.namedItem(name);
  const defaults = {
    floor: { length: 20, width: 20, coats: 2, coverageRate: 160, wastePct: 7 },
    rectangle: { length: 48, width: 18, depth: 1.25, wastePct: 8 },
    round: { diameter: 24, depthRound: 0.5, wastePct: 8 }
  };
  let shape = field("shape").value;
  let unit = field("unit").value;
  const factor = (key, project, system) => {
    if (system !== "metric" || ["coats", "wastePct"].includes(key)) return 1;
    if (key === "coverageRate") return 0.3048 ** 2 / (form.dataset.rateBasis === "liter" ? L_PER_US_GALLON : 1);
    return project === "floor" ? 0.3048 : CM_PER_INCH;
  };
  if (unit === "metric") {
    for (const key of Object.keys(defaults[shape])) {
      if (field(key)?.value !== "") defaults[shape][key] = Number(field(key).value) / factor(key, shape, unit);
    }
  }
  const coatsWord = form.dataset.coatsWord || "coats";
  const extraWord = form.dataset.extraWord || "extra";
  const render = () => {
    const floor = shape === "floor";
    const linear = unit === "metric" ? (floor ? "m" : "cm") : (floor ? "ft" : "in");
    const rateUnit = perLiter({unit, rateBasis: form.dataset.rateBasis}) ? "m²/L" : linear + "²/gal";
    for (const input of form.querySelectorAll("input")) {
      const label = input.closest("label");
      label.hidden = input.disabled = !Object.hasOwn(defaults[shape], input.name);
      label.querySelector("b").textContent = ({coats: "", coverageRate: rateUnit, wastePct: "%"})[input.name] ?? linear;
    }
    const extra = `${(field("wastePct").value ? field("wastePct").valueAsNumber.toLocaleString(form.dataset.numberLocale, {maximumFractionDigits:9}) : "–")}% ${extraWord}`;
    form.querySelector("[data-assumptions]").textContent = floor
      ? `${field("coats").value} ${coatsWord} · ${(field("coverageRate").value ? field("coverageRate").valueAsNumber.toLocaleString(form.dataset.numberLocale, {maximumFractionDigits: 9}) : "–")} ${rateUnit} · ${extra}` : extra;
    compute(form);
  };
  for (const input of form.querySelectorAll("input")) input.addEventListener("input", render);
  form.addEventListener("change", event => {
    if (event.target.tagName !== "SELECT") return;
    // Store canonical dimensions in feet or inches, even across project switches.
    for (const key of Object.keys(defaults[shape])) {
      defaults[shape][key] = field(key).value === "" ? null : Number(field(key).value) / factor(key, shape, unit);
    }
    shape = field("shape").value;
    unit = field("unit").value;
    for (const [key, value] of Object.entries(defaults[shape])) {
      field(key).value = value === null ? "" : roundForInput(value * factor(key, shape, unit));
    }
    render();
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const link = form.querySelector("[data-full-volume-link]");
    if (!link.hidden) link.click();
  });
  render();
}

if (typeof document !== "undefined") {
  document.querySelectorAll('form[data-calculator-type="instant"]').forEach(initInstant);
}
