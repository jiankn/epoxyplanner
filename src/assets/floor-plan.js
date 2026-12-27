import { downloadRows } from "./csv.js";

const layers = [
  ["primer", 250, 1, 7, 1, 58],
  ["flakes", 12.5, 1, 10, 40, 110],
  ["top", 200, 1, 7, 1, 95]
];

const floorCopy = {
  en: {
    materials: "DIY shopping list",
    bids: "Compare installed quotes",
    exportBtn: "Export",
    intro: "Worked example in {cur}. Replace the yields and prices with your labels and quotes. This list excludes labor. Include your own preparation expenses below.",
    baseLabel: "Base coat from kit comparison",
    layerNames: { primer: "Primer", flakes: "Flakes", top: "Topcoat" },
    passes: "Passes", coats: "Coats", extra: "Extra %", perPack: "{cur} / pack",
    tools: "Tools & preparation ({cur})", other: "Other expenses ({cur})",
    bidsIntro: "Enter {cur} per ft² for the same work. Divide fixed bid amounts by the floor area first. Rates stay fixed when you resize. Enter 0 for items bundled elsewhere. Blank means unconfirmed.",
    bidA: "Bid A", bidB: "Bid B",
    scopes: ["Surface preparation", "Primer & base coat", "Flake broadcast", "Topcoat", "Labor & other fees"],
    total: "Total", checkQty: "Check quantity and price",
    needed: "{need} {u} needed · {count} × {size} {u} · {spare} {u} left · {total}",
    missingAmounts: "Missing or invalid amounts", missing: "Missing",
    checkBids: "Check both bids", sameTotal: "Same total", saves: "{pick} saves {amount}",
    excluded: "Excluded", excludesLabor: "Excludes labor"
  },
  "pt-BR": {
    materials: "Lista de compras DIY",
    bids: "Comparar orçamentos instalados",
    exportBtn: "Exportar",
    intro: "Exemplo ilustrativo em {cur}. Substitua rendimentos e preços pelos seus rótulos e cotações. Esta lista não inclui mão de obra.",
    baseLabel: "Camada base da comparação de kits",
    layerNames: { primer: "Primer / fundo", flakes: "Flocos", top: "Acabamento" },
    passes: "Passadas", coats: "Demãos", extra: "Sobra %", perPack: "{cur} / embalagem",
    tools: "Ferramentas e preparo ({cur})", other: "Outras despesas ({cur})",
    bidsIntro: "Informe o valor em {cur} por ft² para o mesmo escopo. Divida valores fechados pela área primeiro. Zero indica item já incluído.",
    bidA: "Orçamento A", bidB: "Orçamento B",
    scopes: ["Preparo do piso", "Primer e camada base", "Aplicação de flocos", "Acabamento", "Mão de obra e extras"],
    total: "Total", checkQty: "Verifique quantidade e preço",
    needed: "{need} {u} necessários · {count} × {size} {u} · {spare} {u} de sobra · {total}",
    missingAmounts: "Valores ausentes ou inválidos", missing: "Falta valor",
    checkBids: "Confira os dois orçamentos", sameTotal: "Mesmo total", saves: "{pick} economiza {amount}",
    excluded: "Excluído", excludesLabor: "Não inclui mão de obra"
  },
  es: {
    materials: "Lista de compra DIY",
    bids: "Comparar presupuestos instalados",
    exportBtn: "Exportar",
    intro: "Ejemplo orientativo en {cur}. Sustituye rendimientos y precios por los de tus fichas y presupuestos. No incluye mano de obra.",
    baseLabel: "Capa base de la comparativa de kits",
    layerNames: { primer: "Imprimación", flakes: "Escamas", top: "Capa de acabado" },
    passes: "Pasadas", coats: "Capas", extra: "Margen %", perPack: "{cur} / envase",
    tools: "Herramientas y preparación ({cur})", other: "Otros gastos ({cur})",
    bidsIntro: "Introduce {cur} por ft² para el mismo trabajo. Divide los importes cerrados por la superficie. Cero indica partida incluida.",
    bidA: "Oferta A", bidB: "Oferta B",
    scopes: ["Preparación del soporte", "Imprimación y capa base", "Espolvoreo de escamas", "Acabado", "Mano de obra y otros"],
    total: "Total", checkQty: "Revisa cantidad y precio",
    needed: "{need} {u} necesarios · {count} × {size} {u} · {spare} {u} sobrantes · {total}",
    missingAmounts: "Faltan valores o no son válidos", missing: "Falta dato",
    checkBids: "Revisa ambas ofertas", sameTotal: "Mismo total", saves: "{pick} ahorra {amount}",
    excluded: "Excluido", excludesLabor: "Sin mano de obra"
  },
  fr: {
    materials: "Liste d’achat DIY",
    bids: "Comparer des devis posés",
    exportBtn: "Exporter",
    intro: "Exemple indicatif en {cur}. Remplacez rendements et prix par vos fiches techniques et devis. Cette liste exclut la main-d’œuvre.",
    baseLabel: "Couche de base issue des kits",
    layerNames: { primer: "Primaire", flakes: "Paillettes", top: "Couche de finition" },
    passes: "Passes", coats: "Couches", extra: "Marge %", perPack: "{cur} / pot",
    tools: "Outillage et préparation ({cur})", other: "Autres frais ({cur})",
    bidsIntro: "Indiquez {cur} par ft² à périmètre égal. Divisez d’abord les forfaits par la surface. Saisissez 0 si un poste est déjà inclus.",
    bidA: "Devis A", bidB: "Devis B",
    scopes: ["Préparation du support", "Primaire et couche de base", "Saupoudrage paillettes", "Finition", "Main-d’œuvre et divers"],
    total: "Total", checkQty: "Vérifiez quantité et prix",
    needed: "{need} {u} requis · {count} × {size} {u} · {spare} {u} restants · {total}",
    missingAmounts: "Montants manquants ou invalides", missing: "Manquant",
    checkBids: "Vérifiez les deux devis", sameTotal: "Même total", saves: "{pick} économise {amount}",
    excluded: "Exclu", excludesLabor: "Hors main-d’œuvre"
  },
  de: {
    materials: "DIY-Einkaufsliste",
    bids: "Handwerker-Angebote vergleichen",
    exportBtn: "Exportieren",
    intro: "Rechenbeispiel in {cur}. Ersetze Reichweiten und Preise durch deine Datenblätter und Angebote. Ohne Arbeitslohn.",
    baseLabel: "Basisschicht aus Gebindevergleich",
    layerNames: { primer: "Grundierung", flakes: "Farbchips", top: "Versiegelung" },
    passes: "Gänge", coats: "Schichten", extra: "Reserve %", perPack: "{cur} / Gebinde",
    tools: "Werkzeug & Vorbereitung ({cur})", other: "Sonstige Kosten ({cur})",
    bidsIntro: "Gib {cur} pro ft² für gleichen Leistungsumfang ein. Pauschalangebote zuerst durch die Fläche teilen. 0 bedeutet im Preis enthalten.",
    bidA: "Angebot A", bidB: "Angebot B",
    scopes: ["Untergrundvorbereitung", "Grundierung & Basisschicht", "Chip-Einstreuung", "Deckversiegelung", "Lohn & Nebenkosten"],
    total: "Summe", checkQty: "Menge und Preis prüfen",
    needed: "{need} {u} nötig · {count} × {size} {u} · {spare} {u} Rest · {total}",
    missingAmounts: "Fehlende oder ungültige Werte", missing: "Fehlt",
    checkBids: "Beide Angebote prüfen", sameTotal: "Gleiche Summe", saves: "{pick} spart {amount}",
    excluded: "Abgewählt", excludesLabor: "Ohne Arbeitslohn"
  },
  it: {
    materials: "Lista acquisti fai da te",
    bids: "Confronta preventivi posati",
    exportBtn: "Esporta",
    intro: "Esempio indicativo in {cur}. Sostituisci rese e prezzi con le tue schede tecniche e preventivi. Manodopera esclusa.",
    baseLabel: "Strato base dal confronto kit",
    layerNames: { primer: "Primer", flakes: "Scaglie", top: "Finitura" },
    passes: "Passate", coats: "Mani", extra: "Margine %", perPack: "{cur} / confezione",
    tools: "Attrezzi e preparazione ({cur})", other: "Altre spese ({cur})",
    bidsIntro: "Inserisci {cur} per ft² a parità di lavoro. Dividi i forfait per la superficie. Inserisci 0 se la voce è già inclusa.",
    bidA: "Offerta A", bidB: "Offerta B",
    scopes: ["Preparazione fondo", "Primer e strato base", "Spolvero scaglie", "Finitura", "Manodopera e varie"],
    total: "Totale", checkQty: "Verifica quantità e prezzo",
    needed: "{need} {u} necessari · {count} × {size} {u} · {spare} {u} avanzo · {total}",
    missingAmounts: "Importi mancanti o non validi", missing: "Mancante",
    checkBids: "Controlla entrambe le offerte", sameTotal: "Stesso totale", saves: "{pick} risparmia {amount}",
    excluded: "Escluso", excludesLabor: "Manodopera esclusa"
  }
};

const scopeRates = [
  [1, 1.25],
  [2, 2.25],
  [0.5, 0.75],
  [1, 1.25],
  [1.25, 1.625]
];

const fmtText = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ""));
const field = (name, label, value) => `<label class="field"><span>${label}</span>
  <input data-floor="${name}" type="number" step="any" min="0" inputmode="decimal" value="${value}"></label>`;
const section = (key, name, btnLabel, content) => `<details class="floor-sheet" id="${key}" data-sheet="${key}">
  <summary>${name}<span data-summary></span></summary>
  ${content}<div class="plan-bottom"><strong role="status"></strong>
    <button type="button" class="button">${btnLabel} ↓ CSV</button></div></details>`;

export function floorSheets(locale = "en", currency = "USD") {
  const c = floorCopy[locale] || floorCopy.en;
  const cur = currency || "USD";
  return section("materials", c.materials, `${c.exportBtn} ${keyLabel(locale, "materials")}`, `
    <p class="plan-intro">${fmtText(c.intro, { cur })}</p>
    <div class="coat-line"><label class="field"><span>${c.baseLabel}</span>
      <select data-base><option>A</option><option>B</option></select></label><output data-base-out></output></div>
    ${layers.map(([key, rate, coats, extra, size, price]) => `<div data-layer="${key}">
      <label class="check"><input type="checkbox" checked>${c.layerNames[key]}</label>
      <div class="coat-fields">${field(key + "Rate", key === "flakes" ? "lb / 100 ft²" : "ft² / gal", rate)}
        ${field(key + "Coats", key === "flakes" ? c.passes : c.coats, coats)}${field(key + "Extra", c.extra, extra)}
        ${field(key + "Size", key === "flakes" ? "lb / box" : "gal / kit", size)}${field(key + "Price", fmtText(c.perPack, { cur }), price)}</div>
      <output></output></div>`).join("")}
    <div class="field-grid field-grid--two">${field("tools", fmtText(c.tools, { cur }), 125)}${field("other", fmtText(c.other, { cur }), 0)}</div>`)
    + section("bids", c.bids, `${c.exportBtn} ${keyLabel(locale, "bids")}`, `
    ${locale==="en" && globalThis.document?.getElementById("repair-length") ? '<a class="repair-link" href="#repair-length">What if repairs cost extra per linear foot? ↓</a>' : ""}
    <p class="plan-intro">${fmtText(c.bidsIntro, { cur })}</p>
    <div class="bid-grid"><b data-area></b><b>${c.bidA}</b><b>${c.bidB}</b>
      ${c.scopes.map((name, i) => `<span>${name}</span>${field("A" + i, "A · " + name, scopeRates[i][0])}${field("B" + i, "B · " + name, scopeRates[i][1])}`).join("")}
      <b>${cur} / ft²</b><output data-rate-a></output><output data-rate-b></output>
      <b>${c.total}</b><output data-bid-a></output><output data-bid-b></output></div>`);
}

function keyLabel(locale, key) {
  if (!locale || locale === "en") return key;
  return key === "materials" ? "CSV" : "CSV";
}

export function refreshFloor(state, options, quoteOption, money) {
  const { panel, fmt, result, input, unit, data } = state;
  const c = floorCopy[data?.locale] || floorCopy.en;
  const cur = data?.currency || "USD";
  const area = result.floorAreaSqFt;
  const el = selector => panel.querySelector(selector);
  const val = key => el('[data-floor="' + key + '"]').valueAsNumber;
  const finish = (key, message, rows) => {
    const sheet = el('[data-sheet="' + key + '"]');
    sheet.querySelector("[data-summary]").textContent = message;
    sheet.querySelector("[role=status]").textContent = message;
    const button = sheet.querySelector("button");
    button.disabled = !rows;
    button.onclick = rows ? () => downloadRows("garage-" + key, rows) : null;
  };
  const key = el("[data-base]").value;
  const base = options[key === "A" ? 0 : 1];
  const rows = [["Floor (ft²)", area], ["Layer", "Coverage (ft²/gal or lb/100 ft²)", c.coats, c.extra, "Unit", "Required", "Pack size", `Pack price (${cur})`, "Packs", "Spare", cur]];
  let cents = 0, ready = true;
  function add(output, name, q, rate, coats, extra, u, size, price) {
    if (!q || q.total === null) {
      ready = false;
      output.textContent = c.checkQty;
      return;
    }
    const need = q.purchased - q.spare;
    rows.push([name, rate, coats, extra, u, need, size, price, q.count, q.spare, q.total]);
    cents += Math.round(q.total * 100);
    output.textContent = fmtText(c.needed, { need: fmt(need), u, count: q.count, size: fmt(size), spare: fmt(q.spare), total: money(q.total) });
  }
  const number = name => input(name).valueAsNumber;
  add(el("[data-base-out]"), "Base " + key, base, number("rate"), number("coats"), number("waste"), unit.value, number("size" + key), number("price" + key));
  for (const [id] of layers) {
    const name = c.layerNames[id];
    const layer = el('[data-layer="' + id + '"]');
    const enabled = layer.querySelector("input").checked;
    layer.querySelector(".coat-fields").hidden = layer.querySelector("output").hidden = !enabled;
    if (!enabled) { rows.push([name, c.excluded]); continue; }
    const [rate, coats, extra, size, price] = ["Rate", "Coats", "Extra", "Size", "Price"].map(k => val(id + k));
    const need = area * coats * (id === "flakes" ? rate / 100 : 1 / rate) * (1 + extra / 100);
    const q = Number.isSafeInteger(coats) && coats > 0 && extra >= 0 && extra <= 100 ? quoteOption(need, size, price) : null;
    add(layer.querySelector("output"), name, q, rate, coats, extra, id === "flakes" ? "lb" : "gal", size, price);
  }
  for (const name of ["tools", "other"]) {
    const amount = val(name);
    const cost = quoteOption(1, 1, amount);
    if (!cost) ready = false;
    else { rows.push([name + ` (${cur})`, amount]); cents += Math.round(cost.total * 100); }
  }
  ready = ready && Number.isSafeInteger(cents);
  rows.push([`DIY ${c.total} (${cur})`, cents / 100], [c.excludesLabor]);
  finish("materials", ready ? money(cents / 100) : c.missingAmounts, ready ? rows : null);

  el("[data-area]").textContent = fmt(area) + " ft²";
  const bids = [["Floor (ft²)", area], ["Scope", `A (${cur}/ft²)`, `B (${cur}/ft²)`]];
  const rates = [0, 0];
  c.scopes.forEach((name, i) => {
    const pair = [val("A" + i), val("B" + i)];
    pair.forEach((n, j) => rates[j] += n >= 0 ? n : NaN);
    bids.push([name, ...pair]);
  });
  const totals = rates.map(n => Math.round(n * area * 100));
  for (const [i, id] of ["a", "b"].entries()) {
    const valid = Number.isSafeInteger(totals[i]);
    el("[data-rate-" + id + "]").textContent = valid ? rates[i].toLocaleString(data?.numberLocale || "en-US", { maximumFractionDigits: 5 }) : c.missing;
    el("[data-bid-" + id + "]").textContent = valid ? money(totals[i] / 100) : "—";
  }
  const diff = totals[0] - totals[1];
  const complete = totals.every(Number.isSafeInteger);
  bids.push([`${cur}/ft²`, ...rates], [`${c.total} (${cur})`, ...totals.map(x => x / 100)], [`Difference (${cur})`, Math.abs(diff) / 100]);
  finish("bids", !complete ? c.checkBids : diff === 0 ? c.sameTotal : fmtText(c.saves, { pick: diff < 0 ? "A" : "B", amount: money(Math.abs(diff) / 100) }), complete ? bids : null);
}
