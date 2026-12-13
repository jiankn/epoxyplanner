import { POUR_PRODUCTS } from "./pour-products.js";
import { downloadRows } from "./csv.js";
import { floorSheets, refreshFloor } from "./floor-plan.js";

const gallon = 3.785411784;
const labels = {
  de: ["Gebinde vergleichen","Einkaufsliste","Bedarf","Gebindegröße","Preis pro Gebinde","Gebinde","Rest","Summe","Ersparnis","Angebot exportieren","Beispielgrößen und Preise. Gib die Mischmenge und den Preis pro Gebinde an. Es werden nur ganze Gebinde gekauft.","Positive Mengen und gültige Preise angeben.","Schichten","Untergrund","Gleiche Summe","Option","Einkauf","Preisdifferenz","Preis fehlt","Geschätzte Menge"],
  it: ["Confronta i kit","Piano di acquisto","Necessario","Volume del kit","Prezzo per kit","Kit da comprare","Avanzo","Totale","Risparmio","Esporta preventivo","Volumi e prezzi di esempio. Indica il volume miscelato e il prezzo per kit. Si acquistano solo kit interi.","Inserisci volumi positivi e prezzi validi.","Mani","Supporto","Stesso totale","Opzione","Acquisto","Differenza di prezzo","Prezzo mancante","Quantità stimata"],
  en: ["Compare kits", "Material plan", "Required", "Kit size", "Price per kit", "Buy", "Left over", "Total", "Save", "Export quote", "Example sizes and prices. Enter the mixed yield and price of each kit. Totals cover whole kits only.", "Enter positive sizes and valid prices.", "Coats", "Base", "Same total", "Option", "Purchased", "Price difference", "Price needed", "Estimated quantity"],
  "pt-BR": ["Comparar kits", "Plano de compra", "Necessário", "Volume do kit", "Preço por kit", "Comprar", "Sobra", "Total", "Economize", "Exportar orçamento", "Volumes e preços ilustrativos. Informe o volume misturado e o preço de cada kit. Totais apenas para kits inteiros.", "Informe volumes positivos e preços válidos.", "Demãos", "Base", "Mesmo total", "Opção", "Compra", "Diferença de preço", "Informe o preço", "Quantidade estimada"],
  es: ["Comparar kits", "Plan de compra", "Necesario", "Volumen del kit", "Precio por kit", "Comprar", "Sobrante", "Total", "Ahorro", "Exportar presupuesto", "Tamaños y precios de ejemplo. Introduce el volumen mezclado y el precio de cada kit. El total solo incluye kits completos.", "Introduce volúmenes positivos y precios válidos.", "Capas", "Base", "Mismo total", "Opción", "Compra", "Diferencia de precio", "Falta el precio", "Cantidad estimada"],
  fr: ["Comparer les kits", "Liste d’achat", "Besoin", "Volume du kit", "Prix par kit", "Acheter", "Reste", "Total", "Économie", "Exporter le devis", "Volumes et prix indicatifs. Indiquez le volume mélangé et le prix de chaque kit. Le total couvre uniquement les kits entiers.", "Saisissez des volumes positifs et des prix valides.", "Couches", "Support", "Même total", "Option", "Achat", "Écart de prix", "Prix à saisir", "Quantité estimée"]
};

export function quoteOption(required, size, price) {
  if (![required, size].every(x => Number.isFinite(x) && x > 0)) return null;
  const count = Math.max(1, Math.ceil(required / size - 1e-12));
  const purchased = count * size;
  if (!Number.isSafeInteger(count) || !Number.isFinite(purchased)) return null;
  let total = null;
  if (price !== null) {
    const cents = Math.round(price * 100);
    if (!Number.isFinite(price) || price < 0 || Math.abs(price * 100 - cents) > 1e-6 || !Number.isSafeInteger(cents * count)) return null;
    total = cents * count / 100;
  }
  return { count, purchased, spare: Math.max(0, purchased - required), total };
}

// Only propose mixed sizes when they strictly improve on both single-size
// purchases. Bound work for unusually large quantities during live typing.
export function combinedPurchase(required, sizes, prices) {
  const singles = sizes.map((size,i)=>quoteOption(required,size,prices[i]));
  if (singles.some(q=>!q || q.total==null)) return null;
  const first = singles[0].count <= singles[1].count ? 0 : 1;
  const second = 1-first;
  if (singles[first].count>10000) return null;
  const cents = prices.map(p=>Math.round(p*100));
  const threshold = Math.min(...singles.map(q=>Math.round(q.total*100)));
  let best=null;
  for(let n=1;n<singles[first].count;n++){
    const m=Math.ceil((required-n*sizes[first])/sizes[second]-1e-12);
    if (!Number.isSafeInteger(m) || m<1) continue;
    const total=n*cents[first]+m*cents[second];
    const purchase=n*sizes[first]+m*sizes[second];
    if (total>=threshold || !Number.isFinite(purchase) || purchase+required*1e-12<required) continue;
    const spare=Math.max(0,purchase-required);
    if (!best || total<best.cents || (total===best.cents && spare<best.spare)) {
      best={counts:first ? [m,n] : [n,m],cents:total,total:total/100,purchase,spare,save:(threshold-total)/100};
    }
  }
  return best;
}
const sameProduct = {
  en:"Only combine kit sizes of the same product.",
  "pt-BR":"Combine apenas tamanhos diferentes do mesmo produto.",
  es:"Combina solo formatos del mismo producto.",
  fr:"Combinez uniquement des formats du même produit.",
  de:"Nur Gebinde desselben Produkts kombinieren.",
  it:"Combina soltanto formati dello stesso prodotto."
};

const segmentCopy = {
  en: ["Widths in", "Depth"],
  "pt-BR": ["Larguras em", "Profundidade"],
  es: ["Anchos en", "Profundidad"],
  fr: ["Largeurs en", "Profondeur"],
  de: ["Breiten in", "Tiefe"],
  it: ["Larghezze in", "Profondità"]
};

function drawing(type, data, result, fmt, words) {
  if (type === "mix-ratio") {
    const a = Number(data.ratioA), b = Number(data.ratioB);
    const pct = 100 / (1 + b / a);
    return `<div class="ratio-legend"><span>A · ${fmt(pct)}%</span><span>B · ${fmt(100-pct)}%</span></div>
      <div class="ratio-track"><div style="width:${pct}%"></div></div>`;
  }
  const metric = data.coverageGoal === "stock" || data.unit === "metric";
  const floor = ["floor-cost","garage-floor"].includes(type);
  const linear = floor ? (metric ? "m" : "ft") : (metric ? "cm" : "in");
  const length = Number(data.length || data.sideLength);
  const width = Number(data.width || data.sideLength || data.avgWidth);
  const diameter = Number(data.diameterSphere || data.diameter);
  const metricArea = data.areaUnit ? data.areaUnit === "sqm" : metric;
  const area = result.floorAreaSqFt != null ? result.floorAreaSqFt * (metric ? 0.09290304 : 1)
    : result.areaSquareMeters != null ? result.areaSquareMeters / (metricArea ? 1 : 0.09290304) : 0;
  const center = area ? fmt(area) + (metricArea ? " m²" : " ft²") : "";
  const t = (x,y,txt,anchor="middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="white" stroke="none" font-size="14" font-weight="600">${txt}</text>`;
  let art = "";
  if (type==="river" && data.riverMode==="segment") {
    const widths = Object.entries(data).filter(([k,v])=>/^segmentWidth[0-9]+$/.test(k)&&v!=="").map(([,v])=>Number(v));
    const step=304/widths.length;
    const max=Math.max(...widths);
    art=t(190,20,fmt(length)+" "+linear);
    widths.forEach((value,i)=>{
      const h=84*value/max;
      art+=`<rect x="${38+i*step}" y="${87-h/2}" width="${step}" height="${h}" fill="#ffffff30"/>`;
      if (widths.length<=7) art+=t(38+(i+.5)*step,92,fmt(value));
    });
    const [widthsWord, depthWord] = segmentCopy[data.locale] || segmentCopy.en;
    art+=t(190,157,widthsWord+" "+linear+" · "+depthWord+" "+fmt(+data.depth)+" "+linear);
  } else if (diameter && !center) {
    const sphere = data.shape === "sphere";
    art = sphere ? '<circle cx="190" cy="78" r="59" fill="#fff2"/><ellipse cx="190" cy="78" rx="59" ry="17" stroke-dasharray="4" fill="none"/>'
      : '<ellipse cx="190" cy="44" rx="90" ry="27" fill="#fff3"/><path d="M100 44v67a90 27 0 0 0 180 0V44" fill="#fff1"/>';
    art += t(190, sphere ? 55 : 49, "Ø " + fmt(diameter) + " " + linear);
    if (data.depthRound) art += t(319,89,fmt(+data.depthRound)+" "+linear);
  } else if ((length && width) || center) {
    const ratio = length && width ? Math.min(2.6, Math.max(.38, length / width)) : 1;
    const x = 156 * ratio / (1 + ratio), y = 156 - x;
    const point = (a,b) => `${190+a-b},${91-(a+b)*.38}`;
    const base = `${point(0,0)} ${point(x,0)} ${point(x,y)} ${point(0,y)}`;
    const n = Number(data.coats || 1) + (type==="local-floor" && Number(data.primerRate)>0 ? 1 : 0);
    const layers = Math.min(n,8);
    for (let i=layers; i>=0; i--) {
      art += `<g transform="translate(0 ${10 + i * Math.min(12,44/layers)})">
        <polygon points="${base}" fill="${i === layers ? "#153999" : "#3065ff"}"/>
        <path d="M${point(0,y)} L190 91 L${point(x,0)} v6 L190 97 L${190-y} ${97-y*.38}Z" fill="${i===layers?"#153999":"#1245df"}"/></g>`;
    }
    if (center) art += t(190+(x-y)/2,65,center);
    if (length && width && type !== "countertop") {
      art += t(190-y-10,104-y*.38,fmt(width)+" "+linear,"end") + t(190+x+10,104-x*.38,fmt(length)+" "+linear,"start");
    }
    if (data.coats) art += t(190,168,words[12]+" × "+n+"  +  "+words[13]);
    else if (data.depth || data.sideLength) art += t(190,149,fmt(Number(data.depth || data.sideLength))+" "+linear);
  }
  return art ? `<svg viewBox="0 0 380 180" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">${art}</svg>` : "";
}

const floorSeparateNote = {
  en: ["Separate coating estimate for the same floor. Do not add it to an installed price.", "Coats", "Coverage (ft²/gal)", "Extra (%)"],
  "pt-BR": ["Estimativa separada de material para o mesmo piso. Não some ao preço instalado.", "Demãos", "Rendimento (ft²/gal)", "Sobra (%)"],
  es: ["Estimación separada de material para el mismo suelo. No la sumes al precio instalado.", "Capas", "Rendimiento (ft²/gal)", "Margen (%)"],
  fr: ["Estimation séparée du matériau pour le même sol. Ne l’ajoutez pas au prix posé.", "Couches", "Rendement (ft²/gal)", "Marge (%)"],
  de: ["Separate Materialschätzung für denselben Boden. Nicht zum verlegten Preis addieren.", "Schichten", "Reichweite (ft²/gal)", "Reserve (%)"],
  it: ["Stima separata del materiale per lo stesso pavimento. Non sommarla al prezzo posato.", "Mani", "Resa (ft²/gal)", "Margine (%)"]
};

const plans = new WeakMap();
function setup(panel, floorCost, words, currency, metric, smallBatch = false, locale = "en") {
  const field = (label, key, value, step = "any") => `<label class="field"><span>${label}</span>
    <input data-item="${key}" type="number" inputmode="decimal" step="${step}" min="0" value="${value}"></label>`;
  const perLiter = currency === "BRL" ? 85 : currency === "EUR" ? 28 : null;
  const pack = (key, size, price) => `<fieldset class="pack" data-pack="${key}"><legend>${words[15]} ${key}</legend>
    <div class="field-grid field-grid--two">${field(words[3], "size"+key, size)}${field(words[4]+" ("+currency+")", "price"+key, price,"0.01")}</div>
    <div class="pack-output"></div></fieldset>`;
  const sizeA = smallBatch ? 1 : (metric ? 5 : 3);
  const sizeB = smallBatch ? (metric ? 0.5 : 0.25) : 1;
  const priceA = smallBatch ? (metric ? (perLiter ?? 29) : 79) : (metric ? (perLiter ? 5 * perLiter : 120) : 210);
  const priceB = smallBatch ? (metric ? (perLiter ? +(0.5 * perLiter).toFixed(2) : 18) : 28) : (metric ? (perLiter ?? 29) : 79);
  const [fNote, fCoats, fRate, fExtra] = floorSeparateNote[locale] || floorSeparateNote.en;
  panel.innerHTML = `<div class="plan-title"><h2>${words[1]}</h2><select aria-label="${words[3]}" data-pack-unit><option value="gal">US gal</option><option value="L">L</option></select></div>
    <p class="plan-intro">${words[10]}</p>
    ${floorCost ? `<p>${fNote}</p>
      <div class="field-grid field-grid--three">${field(fCoats, "coats", 2,1)}${field(fRate, "rate",160)}${field(fExtra, "waste",7)}</div>` : ""}
    <p class="plan-required" aria-live="polite"></p>
    <div class="packs">${pack("A",sizeA,priceA)}${pack("B",sizeB,priceB)}</div>
    <div class="combined-packs" hidden data-combined></div>
    <div class="plan-bottom"><strong role="status"></strong><button type="button" class="button" data-quote-export>${words[9]} ↓ CSV</button></div>${floorCost ? floorSheets(locale, currency) : ""}`;
  const unit = panel.querySelector("[data-pack-unit]");
  unit.value = metric ? "L" : "gal";
  const input = key => panel.querySelector('[data-item="'+key+'"]');
  const state = { unit, input, floorCost, words, customPrices:new Set() };
  plans.set(panel, state);
  if (floorCost) {
    const shortcuts=panel.closest(".workspace").querySelector(".sheet-links");
    for (const button of shortcuts.querySelectorAll("button")) {
      button.onclick=()=>{
        const sheet=panel.querySelector("#"+button.dataset.openSheet);
        sheet.open=true;
        sheet.querySelector("summary").focus({preventScroll:true});
        sheet.scrollIntoView();
      };
    }
    const openHash=()=>{
      if (["#materials","#bids"].includes(location.hash)) panel.querySelector(location.hash).open=true;
    };
    openHash();
    window.addEventListener("hashchange",openHash);
  }
  let previous = unit.value;
  unit.onchange = () => {
    if (previous === unit.value) return;
    for (const key of ["sizeA","sizeB"]) {
      const el = input(key);
      if (el.value) el.value = Number((+el.value * (unit.value === "gal" ? 1/gallon : gallon)).toPrecision(14));
    }
    previous = unit.value;
    refresh(state);
  };
  panel.addEventListener("input", e => {
    if (e.target.matches("[data-item],[data-base]")) state.edited=true;
    if (e.target.matches("[data-item^=price]")) state.customPrices.add(e.target.dataset.item);
    if (e.target !== unit) refresh(state);
  });
  panel.querySelector("[data-quote-export]").onclick = () => downloadRows("epoxy-quote",state.rows);
  return state;
}

function refresh(state) {
  const { result, data, panel, words:w, input, unit, fmt, floorCost } = state;
  if (panel.hidden) return;
  const money = n => new Intl.NumberFormat(data.numberLocale,{style:"currency",currency:data.currency}).format(n);
  let liters = result.recommendedLiters;
  if (floorCost) {
    const [coats, rate, waste] = ["coats","rate","waste"].map(k => input(k).valueAsNumber);
    liters = Number.isSafeInteger(coats) && coats>0 && rate>0 && waste>=0 && waste<=100
      ? result.floorAreaSqFt * coats / rate * (1+waste/100) * gallon : NaN;
    state.drawing.innerHTML = drawing("floor-cost",{ ...data, coats: Number.isFinite(liters) ? coats : 1 },result,fmt,w);
  }
  const required = liters / (unit.value==="L"?1:gallon);
  const volume = n => fmt(n) + " " + unit.value;
  panel.querySelector(".plan-required").textContent = w[2]+" · "+(Number.isFinite(required) ? volume(required) : "—");
  const rows = [[document.title], [w[2],required,unit.value], [w[15],w[3]+" ("+unit.value+")",w[4]+" ("+data.currency+")",w[5],w[16]+" ("+unit.value+")",w[6]+" ("+unit.value+")",w[7]+" ("+data.currency+")"]];
  const options = ["A","B"].map(key=>{
    const el = panel.querySelector('[data-pack="'+key+'"]');
    el.classList.remove("winner");
    const price = input("price"+key);
    const size = input("size"+key).valueAsNumber;
    if (!state.product && data.priceUnit==="liter" && !state.customPrices.has("price"+key)) {
      const litersPerPack = size*(unit.value==="L"?1:gallon);
      price.value = litersPerPack>0 && data.pricePerGallon>0 ? (litersPerPack*data.pricePerGallon).toFixed(2) : "";
    }
    const value = price.value === "" && !price.validity.badInput ? null : price.valueAsNumber;
    const q = quoteOption(required,size,value);
    const out = el.querySelector(".pack-output");
    out.replaceChildren();
    if (!q) return null;
    rows.push([key, size, value ?? "", q.count, q.purchased, q.spare, q.total ?? ""]);
    out.innerHTML = `<div><b>${q.count} × ${volume(size)}</b><strong>${q.total===null?"—":money(q.total)}</strong></div>
      <div class="fill"><span style="width:${Math.min(100,100*required/q.purchased)}%"></span></div>
      <div><span>${w[16]} · ${volume(q.purchased)}</span><span>${w[6]} · ${volume(q.spare)}</span></div>`;
    return q;
  });
  let message = w[11];
  const valid = options.every(Boolean);
  if (valid) {
    if (options.some(q=>q.total===null)) message = w[18];
    else {
      const delta = options[0].total-options[1].total;
      const pick = delta<0?"A":"B";
      message = delta===0?w[14]:w[15]+" "+pick+" · "+w[8]+" "+money(Math.abs(delta));
      if (delta!==0) panel.querySelector('[data-pack="'+pick+'"]').classList.add("winner");
      rows.push([w[17],Number(Math.abs(delta).toFixed(2)),data.currency]);
    }
  }
  if (floorCost) {
    refreshFloor(state,options,quoteOption,money);
    const link=panel.closest(".workspace").querySelector('[data-carry-floor-area][href^="/epoxy-floor-coverage-calculator/"]');
    if (link) {
      const query = new URLSearchParams({areaSqFt:result.floorAreaSqFt});
      if (Number.isFinite(liters)) {
        for (const [name,key] of [["coverageRate","rate"],["coats","coats"],["wastePct","waste"]]) query.set(name,input(key).value);
        const base=panel.querySelector("[data-base]").value;
        if(input("size"+base).valueAsNumber>0 && (location.search.includes("example=garage") || state.edited)) {
          query.set("kitSize",input("size"+base).value);
          query.set("kitUnit",unit.value==="L"?"liters":"gallons");
        }
      }
      link.href="/epoxy-floor-coverage-calculator/?"+query+"#calculator";
    }
  }
  const combination = panel.querySelector("[data-combined]");
  const mix = !floorCost && valid && options.every(q=>q.total!=null)
    ? combinedPurchase(required,["A","B"].map(k=>input("size"+k).valueAsNumber),["A","B"].map(k=>input("price"+k).valueAsNumber)) : null;
  combination.hidden = !mix;
  if (mix) {
    const offer = w[15]+" A × "+mix.counts[0]+" + B × "+mix.counts[1];
    const note = sameProduct[data.locale] || sameProduct.en;
    combination.textContent = offer+" · "+volume(mix.purchase)+" · "+w[6]+" "+volume(mix.spare)+" · "+money(mix.total)+" · "+note;
    message = "A + B · "+w[8]+" "+money(mix.save);
    panel.querySelectorAll(".winner").forEach(el=>el.classList.remove("winner"));
    rows.push([offer,w[16]+" ("+unit.value+")",w[6]+" ("+unit.value+")",w[7]+" ("+data.currency+")",w[8]+" ("+data.currency+")"],["A + B",mix.purchase,mix.spare,mix.total,mix.save],[note]);
  }
  if (floorCost) rows.push(["Floor area (ft²)",result.floorAreaSqFt],["Coats",input("coats").value],["Coverage (ft²/gal)",input("rate").value],["Extra (%)",input("waste").value],["Separate floor estimate",result.primary]);
  if (result.massRows) rows.push(...result.massRows);
  rows.push([panel.querySelector(".plan-intro").textContent]);
  state.rows = valid && options.every(q=>q.total!==null) ? rows : null;
  panel.querySelector("[data-quote-export]").disabled = !state.rows;
  panel.querySelector("[role=status]").textContent = message;
}

export function updateMaterialPlan(root,type,result,data) {
  const panel = root.querySelector("[data-material-plan]");
  if (!panel) return;
  const link = root.querySelector("[data-compare-link]");
  const diagram = root.querySelector("[data-drawing]");
  const shortcuts=root.querySelector(".sheet-links");
  if (shortcuts) shortcuts.hidden=!result;
  link.hidden = panel.hidden = diagram.hidden = true;
  if (!result) {
    diagram.replaceChildren();
    const state = plans.get(panel);
    if (state) state.rows = null;
    return;
  }
  const words = labels[data.locale] || labels.en;
  const fmt = n => n.toLocaleString(data.numberLocale,Math.abs(n)<0.1?{maximumSignificantDigits:4}:{maximumFractionDigits:2});
  diagram.innerHTML = drawing(type,data,result,fmt,words);
  diagram.hidden = !diagram.innerHTML;
  const floorCost = type === "floor-cost";
  if (!floorCost && !(result.recommendedLiters>0)) return;
  const state = plans.get(panel) || setup(panel,floorCost,words,data.currency,data.unit==="metric",!floorCost && result.recommendedLiters < 1,data.locale);
  Object.assign(state,{panel, result,data,fmt,drawing:diagram});
  const product=Object.hasOwn(POUR_PRODUCTS,data.pourProduct) ? POUR_PRODUCTS[data.pourProduct] : null;
  if (product && state.product!==product) {
    state.unit.value=product.kitUnit==="liters"?"L":"gal";
    state.unit.onchange();
    for (const [index,key] of ["A","B"].entries()) {
      state.customPrices.delete("price"+key);
      state.input("size"+key).value=product.sizes[index];
      state.input("price"+key).value="";
    }
  }
  if (product || state.product) panel.querySelector(".plan-intro").textContent=product
    ? data.locale && data.locale!=="en" ? product.label+" · "+words[10] : product.label+" · First two published sizes loaded. Enter the mixed yield and price of each option. Totals cover whole kits only."
    : words[10];
  state.product=product;
  if (data.kitSize && (data.kitSize!==state.size || data.kitUnit!==state.kitUnit)) {
    state.unit.value = data.kitUnit === "liters" ? "L" : "gal";
    state.unit.onchange();
    if (Number(data.kitSize)!==state.input("sizeA").valueAsNumber) state.input("priceA").value = "";
    state.input("sizeA").value = data.kitSize;
  }
  state.size = data.kitSize;
  state.kitUnit = data.kitUnit;
  link.textContent = words[0]+"  →";
  link.hidden = panel.hidden = false;
  refresh(state);
}
