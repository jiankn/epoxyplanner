// Coverage is based on mixed material (A+B). Loss and edge allowances
// use the same additive convention in both directions.
const stockLabels = {
  en: ["Calculate", "Resin needed", "Area from kg or L", "Mixed quantity", "Unit", "Mixed density (kg/L)", "Wet thickness per coat (mm)", "Label rate (m²/L)", "Label use (kg/m²)", "Planning coverage", "1.10 kg/L is an example. Replace it with the mixed density from your product sheet.", "Export calculation", "Available material", "Before allowances", "Use the same product and coat count for the entire area."],
  "pt-BR": ["Calcular", "Resina necessária", "Área com kg ou L", "Mistura disponível", "Unidade", "Densidade da mistura (kg/L)", "Espessura úmida por demão (mm)", "Rendimento (m²/L)", "Consumo (kg/m²)", "Área estimada", "1,10 kg/L é um exemplo. Use a densidade da mistura indicada na ficha técnica.", "Exportar cálculo", "Material disponível", "Antes das margens", "Use o mesmo produto e o mesmo número de demãos em toda a área."],
  es: ["Calcular", "Resina necesaria", "Área con kg o L", "Mezcla disponible", "Unidad", "Densidad de la mezcla (kg/L)", "Espesor húmedo por capa (mm)", "Rendimiento (m²/L)", "Consumo (kg/m²)", "Área estimada", "1,10 kg/L es un ejemplo. Usa la densidad de la mezcla indicada en la ficha técnica.", "Exportar cálculo", "Material disponible", "Antes de los márgenes", "Usa el mismo producto y número de capas para toda la superficie."],
  fr: ["Calculer", "Quantité nécessaire", "Surface avec kg ou L", "Mélange disponible", "Unité", "Masse volumique du mélange (kg/L)", "Épaisseur humide par couche (mm)", "Rendement (m²/L)", "Consommation (kg/m²)", "Surface estimée", "1,10 kg/L est un exemple. Utilisez la masse volumique du mélange indiquée sur la fiche technique.", "Exporter le calcul", "Produit disponible", "Avant les marges", "Gardez le même produit et le même nombre de couches sur toute la surface."],
  de: ["Berechnen", "Harzbedarf", "Fläche aus kg oder L", "Verfügbare Mischung", "Einheit", "Dichte der Mischung (kg/L)", "Nassschicht je Auftrag (mm)", "Ergiebigkeit (m²/L)", "Verbrauch (kg/m²)", "Erreichbare Fläche", "1,10 kg/L ist ein Beispiel. Die Dichte der Mischung steht im Produktdatenblatt.", "Berechnung exportieren", "Verfügbares Material", "Ohne Zuschläge", "Für die ganze Fläche gelten dasselbe Produkt und dieselbe Schichtzahl."],
  it: ["Calcola", "Resina necessaria", "Superficie con kg o L", "Miscela disponibile", "Unità", "Densità della miscela (kg/L)", "Spessore umido per mano (mm)", "Resa (m²/L)", "Consumo (kg/m²)", "Superficie stimata", "1,10 kg/L è un esempio. Usa la densità della miscela riportata nella scheda tecnica.", "Esporta calcolo", "Materiale disponibile", "Prima dei margini", "Usa lo stesso prodotto e lo stesso numero di mani per tutta la superficie."]
};
export function stockText(locale) {
  const [goal,needed,area,stock,unit,density,wet,label,mass,estimate,note,download,available,gross,rule] = stockLabels[locale] || stockLabels.en;
  return {goal,needed,area,stock,unit,density,wet,label,mass,estimate,note,download,available,gross,rule};
}

export function stockNeedsDensity(unit,method) {
  return (unit === "kg") !== (method === "mass");
}

export function stockCoverage(data, positive, invalid) {
  const n = key => positive(data,key);
  const quantity = n("stockQuantity"), coats = n("coats");
  const method = data.stockMethod, unit = data.stockUnit;
  if (!["kg","L"].includes(unit) || !["wet","mass","label"].includes(method)) throw new Error(invalid);
  const rate = n({wet:"stockThickness",mass:"stockRate",label:"stockSpread"}[method]);
  const density = stockNeedsDensity(unit,method) ? n("stockDensity") : null;
  const adjusted = density === null ? quantity : unit === "kg" ? quantity / density : quantity * density;
  const perCoat = method === "label" ? 1 / rate : rate;
  const theoretical = adjusted / perCoat / coats;
  const extra = Number(data.wastePct || 0) + Number(data.edgePct || 0);
  const areaSquareMeters = theoretical / (1 + extra / 100);
  const areaSquareFeet = areaSquareMeters / 0.09290304;
  if (![areaSquareMeters,areaSquareFeet,theoretical,adjusted,perCoat].every(n=>Number.isFinite(n) && n>0)) throw new Error(invalid);
  const w = stockText(data.locale);
  const fmt = value => value.toLocaleString(data.numberLocale || "en-US", value < 0.01 ? {maximumSignificantDigits:3} : {maximumFractionDigits:3});
  const title = fmt(quantity)+" "+unit;
  const primary = fmt(areaSquareMeters)+" m²";
  const base = method === "mass" ? "kg" : "L";
  const rows = [[w.available,quantity,unit], ...(density ? [[w.density,density]] : []),
    [w[method],rate],[data.fieldLabels?.coats || "Coats",coats],
    [data.fieldLabels?.wastePct || "Waste %",Number(data.wastePct || 0)],
    [data.fieldLabels?.edgePct || "Edges %",Number(data.edgePct || 0)],
    [w.gross,theoretical,"m²"],[w.estimate,areaSquareMeters,"m²"]];
  return {
    areaSquareMeters,areaSquareFeet,theoretical,primary,primaryLabel:w.estimate,
    secondary:`${title} · ${fmt(areaSquareFeet)} ft²`,
    product:{heading:w.available,copy:w.rule},
    breakdown:[
      ...(density ? [`${title} ${unit === "kg" ? "÷" : "×"} ${fmt(density)} kg/L = ${fmt(adjusted)} ${base}`] : []),
      `${w.gross} · ${fmt(adjusted)} ${base} ${method === "label" ? "× "+fmt(rate)+" m²/L" : "÷ "+fmt(perCoat)+" "+base+"/m²"} ÷ ${coats} = ${fmt(theoretical)} m²`,
      `${fmt(theoretical)} m² ÷ (1 + ${fmt(extra)}%) = ${primary}`
    ],
    worksheet:{title:w.available+" · "+title,note:w.rule,rows}
  };
}

const floors = {
  es: ["Superficie del suelo (m²)", "Imprimación", "Acabado", "Consumo por capa (kg/m²)", "Kit A+B (kg)", "Precio por kit (€)", "Capas de acabado", "Margen (%)", "Mano de obra (€/m²)", "Preparación total (€)", "Kits completos", "Coste de material", "Presupuesto total", "Coste por m²", "Indica precios, mano de obra y preparación. Escribe 0 si no hay coste.", "Cargar ejemplo de presupuesto", "Necesario (kg)", "Compra (kg)", "Sobrante (kg)", "Si no aplicas imprimación, indica 0 en su consumo. Los precios y consumos del ejemplo son ficticios.", "Exportar lista", "Revisa las cantidades, los tamaños y los precios.", "Mano de obra", "Preparación", "Solo cantidades", "Kits por capa"],
  fr: ["Surface du sol (m²)", "Primaire", "Finition", "Consommation par couche (kg/m²)", "Kit A+B (kg)", "Prix du kit (€)", "Couches de finition", "Marge (%)", "Pose (€/m²)", "Préparation totale (€)", "Kits entiers", "Coût des produits", "Coût total", "Coût au m²", "Renseignez les prix, la pose et la préparation. Saisissez 0 pour les postes gratuits.", "Charger un devis fictif", "Besoin (kg)", "Achat (kg)", "Reste (kg)", "Indiquez 0 pour la consommation du primaire si vous ne l’utilisez pas. Les valeurs sont fictives.", "Exporter la liste", "Vérifiez les quantités, les formats et les prix.", "Pose", "Préparation", "Quantités seules", "Kits par couche"],
  it: ["Superficie (m²)", "Primer", "Finitura", "Consumo per mano (kg/m²)", "Kit A+B (kg)", "Prezzo del kit (€)", "Mani di finitura", "Margine (%)", "Posa (€/m²)", "Preparazione totale (€)", "Kit interi", "Costo dei materiali", "Costo totale", "Costo al m²", "Indica i prezzi dei kit, la posa e la preparazione. Inserisci 0 per le voci gratuite.", "Carica preventivo di esempio", "Fabbisogno (kg)", "Acquisto (kg)", "Avanzo (kg)", "Inserisci 0 come consumo del primer se non lo usi. Prezzi e consumi sono esempi ipotetici.", "Esporta elenco", "Verifica le quantità, i formati e i prezzi.", "Posa", "Preparazione", "Solo quantità", "Kit per strato"],
  "pt-BR": ["Área do piso (m²)", "Fundo", "Acabamento", "Consumo por demão (kg/m²)", "Kit A+B (kg)", "Preço por kit (R$)", "Demãos de acabamento", "Margem (%)", "Mão de obra (R$/m²)", "Preparo total (R$)", "Kits inteiros", "Custo do material", "Total do projeto", "Orçamento por m²", "Informe os preços dos kits, a mão de obra e o preparo para obter o orçamento. Use 0 para serviços sem custo.", "Usar exemplo de orçamento", "Necessário (kg)", "Comprar (kg)", "Sobra (kg)", "O fundo é opcional. Use consumo 0 para omitir essa camada. Preços e consumos do exemplo são fictícios.", "Exportar lista", "Preencha os campos com valores válidos. Confira o tamanho e o preço dos kits.", "Mão de obra", "Preparo", "Somente quantidades", "Kits por camada"],
  de: ["Bodenfläche (m²)", "Grundierung", "Deckschicht", "Verbrauch je Schicht (kg/m²)", "Gebinde A+B (kg)", "Preis pro Gebinde (€)", "Deckschichten", "Zuschlag (%)", "Arbeitslohn (€/m²)", "Vorbereitung gesamt (€)", "Ganze Gebinde", "Materialkosten", "Gesamtkosten", "Kosten pro m²", "Für das Budget beide Gebindepreise, Arbeitslohn und Vorbereitung eintragen. Kostenlose Leistungen mit 0 angeben.", "Beispielbudget laden", "Bedarf (kg)", "Einkauf (kg)", "Rest (kg)", "Bei Verbrauch 0 entfällt die Grundierung. Beispielpreise und Verbrauchswerte sind frei gewählt.", "Liste exportieren", "Bitte Eingaben, Gebindegrößen und Preise prüfen.", "Arbeitslohn", "Vorbereitung", "Nur Mengen", "Gebinde je Schicht"]
};
export function floorText(locale) {
  const [area,primer,finish,rate,size,price,coats,extra,labor,prep,count,materials,total,perArea,incomplete,load,need,buy,left,note,download,error,work,preparation,qty,layers]=floors[locale];
  return {area,primer,finish,rate,size,price,coats,extra,labor,prep,count,materials,total,perArea,incomplete,load,need,buy,left,note,download,error,work,preparation,qty,layers};
}

export function floorEstimate(data) {
  const w = floorText(data.locale);
  const fmt = n => n.toLocaleString(data.numberLocale,{maximumFractionDigits:3});
  const money = n => n.toLocaleString(data.numberLocale,{style:"currency",currency:data.currency});
  function value(key,optional=false,allowZero=false) {
    const raw = data[key];
    if (optional && (raw == null || raw === "")) return null;
    const n = Number(raw);
    if (raw == null || raw === "" || !Number.isFinite(n) || n<0 || (!allowZero && n===0)) throw new Error(w.error);
    return n;
  }
  const area = value("surfaceArea"), coats = value("coats"), extra = value("wastePct",false,true);
  if (!Number.isSafeInteger(coats) || extra>100) throw new Error(w.error);
  const layers = [];
  for (const key of ["primer","finish"]) {
    const rate = value(key+"Rate",false,key==="primer");
    if (!rate) continue;
    const size = value(key+"Size"), price = value(key+"Price",true);
    const repeat = key==="primer" ? 1 : coats;
    const need = area * rate * repeat * (1+extra/100);
    const packs = Math.ceil(need/size-Number.EPSILON*4*(need/size));
    const buy = packs*size;
    const left = Math.max(0,buy-need);
    if (!Number.isSafeInteger(packs) || packs<1 || !Number.isFinite(buy)) throw new Error(w.error);
    layers.push({key,rate,repeat,size,need,packs,buy,left,price});
  }
  const labor = value("laborRate",true,true), prep = value("prepTotal",true,true);
  const count = layers.reduce((sum,x)=>sum+x.packs,0);
  const material = layers.every(x=>x.price!=null) ? layers.reduce((sum,x)=>sum+x.packs*x.price,0) : null;
  const total = material!=null && labor!=null && prep!=null ? material + labor*area + prep : null;
  if (!Number.isSafeInteger(count) || !Number.isFinite(labor*area) || (material!=null && !Number.isFinite(material)) || (total!=null && !Number.isFinite(total/area))) throw new Error(w.error);
  const list = layers.map(x=>w[x.key]+" × "+fmt(x.packs)).join(" · ");
  const rows = [[w.area,area],[w.extra,extra],[w.layers,w.rate,w.coats,w.need,w.size,w.count,w.buy,w.left,w.price,data.currency],
    ...layers.map(x=>[w[x.key],x.rate,x.repeat,x.need,x.size,x.packs,x.buy,x.left,x.price??"",x.price==null?"":x.packs*x.price]),
    [w.materials,material??""],[w.labor,labor??""],[w.work,labor==null?"":labor*area],[w.prep,prep??""],[w.total,total??""],[w.perArea,total==null?"":total/area]];
  return {
    layers,areaSquareMeters:area,material,total,primary:total==null ? fmt(count) : money(total),
    primaryLabel:total==null ? w.count : w.total,secondary:list,
    rawText:fmt(area)+" m²",costText:material==null?"":money(material),
    standardText:total==null?"":money(total/area)+"/m²",
    splitText:labor==null?"":money(area*labor),layersText:prep==null?"":money(prep),
    product:{heading:w.layers,copy:w.note},
    breakdown:layers.map(x=>`${w[x.key]} · ${fmt(area)} m² × ${fmt(x.rate)} kg/m² × ${x.repeat} × (1 + ${fmt(extra)}%) = ${fmt(x.need)} kg → ${x.packs} × ${fmt(x.size)} kg · ${w.left} ≈ ${fmt(x.left)}`),
    worksheet:{title:total==null ? w.qty : list,note:total==null?w.incomplete:w.note,rows}
  };
}

const priceLabels = {
  "pt-BR": ["Rendimento ou consumo por demão", "Preço de compra", "Proposta completa (R$)", "Proposta por m²", "Proposta menos cálculo", "Material por m²", "Total estimado", "Preços fictícios. Substitua pelos seus valores. Informe 0 para serviços sem custo e deixe a proposta em branco se não houver.", "Comparar preços", "Consumo estimado", "Exportar comparação"],
  es: ["Rendimiento o consumo por capa", "Precio de compra", "Oferta completa (€)", "Oferta por m²", "Oferta menos cálculo", "Material por m²", "Total estimado", "Precios ficticios. Sustitúyelos por tus importes. Indica 0 si un servicio no tiene coste y deja la oferta en blanco si no la tienes.", "Comparar precios", "Cantidad estimada", "Exportar comparación"],
  de: ["Reichweite oder Verbrauch je Schicht", "Einkaufspreis", "Komplettangebot (€)", "Angebot pro m²", "Angebot minus Schätzung", "Material pro m²", "Geschätzte Gesamtkosten", "Fiktive Preise durch eigene Werte ersetzen. Kostenlose Leistungen mit 0 angeben. Ohne Angebot das letzte Feld leer lassen.", "Preise vergleichen", "Geschätzte Menge", "Vergleich exportieren"],
  fr: ["Rendement ou consommation par couche", "Prix d’achat", "Devis complet (€)", "Devis au m²", "Devis moins estimation", "Produit au m²", "Total estimé", "Prix fictifs à remplacer. Indiquez 0 pour une prestation gratuite. Sans devis, laissez le dernier champ vide.", "Comparer les prix", "Quantité estimée", "Exporter la comparaison"],
  it: ["Resa o consumo per mano", "Prezzo di acquisto", "Preventivo completo (€)", "Preventivo al m²", "Preventivo meno stima", "Materiale al m²", "Totale stimato", "Prezzi ipotetici da sostituire. Indica 0 per le voci gratuite. Lascia vuoto il preventivo se non ne hai uno.", "Confronta i prezzi", "Quantità stimata", "Esporta confronto"]
};
const priceNotes = {
  "pt-BR":["Confira se as duas opções incluem os mesmos serviços e impostos.", "O custo usa a quantidade consumida com margem. Para comprar kits inteiros e calcular o fundo, use a calculadora de piso.", "Confira a área, o consumo e o preço. Preencha mão de obra e preparo com 0 se forem gratuitos."],
  es:["Comprueba que ambas opciones cubran los mismos servicios e impuestos.", "El coste se basa en el consumo con margen. Calcula los kits completos y la imprimación en la calculadora de suelo.", "Revisa superficie, consumo y precio. Indica 0 para los servicios sin coste."],
  fr:["Comparez les mêmes prestations et les mêmes taxes.", "Le calcul porte sur la quantité consommée avec marge. Pour le primaire et les kits entiers, utilisez le calculateur de sol.", "Vérifiez la surface, la consommation et le prix. Indiquez 0 pour les prestations gratuites."],
  de:["Leistungen und Steuern beider Varianten abgleichen.", "Die Schätzung enthält den Verbrauch mit Zuschlag. Volle Gebinde und Grundierung separat im Epoxidboden-Rechner planen.", "Fläche, Verbrauch und Preise prüfen. Kostenlose Leistungen mit 0 angeben."],
  it:["Confronta le stesse prestazioni e imposte.", "La stima usa il consumo con margine. Per il primer e i kit interi usa il calcolo del pavimento.", "Verifica superficie, consumo e prezzo. Indica 0 per le voci gratuite."]
};

export function priceText(locale) {
  const [check,scope,error]=priceNotes[locale];
  const [method,unitPrice,bid,bidRate,gap,perMaterial,estimate,note,compare,amount,download]=priceLabels[locale];
  return {...floorText(locale),check,scope,error,method,unitPrice,bid,bidRate,gap,perMaterial,estimate,note,compare,amount,download};
}

export function priceEstimate(data) {
  const w = priceText(data.locale);
  const money = n => n.toLocaleString(data.numberLocale,{style:"currency",currency:data.currency});
  const fmt = n => n.toLocaleString(data.numberLocale,{maximumFractionDigits:4});
  const number = (key,zero=false) => {
    const raw=data[key], n=Number(raw);
    if (raw==null || String(raw).trim()==="" || !Number.isFinite(n) || n<0 || (!zero && n===0)) throw new Error(w.error);
    return n;
  };
  const area=number("surfaceArea"), coats=number("coats"), waste=number("wastePct",true);
  const method=data.priceMethod;
  if (!Number.isSafeInteger(coats) || waste>100 || !["spread","mass","wet"].includes(method)) throw new Error(w.error);
  const unit=method==="mass"?"kg":"L";
  const rateUnit={spread:"m²/L",mass:"kg/m²",wet:"mm"}[method];
  const rate=number(method+"Rate"), unitPrice=number(method+"Price");
  const labor=number("laborRate",true), prep=number("prepTotal",true);
  const bid=data.bidTotal==null || data.bidTotal==="" ? null : number("bidTotal");
  const quantity=area*coats*(method==="spread"?1/rate:rate)*(1+waste/100);
  const material=quantity*unitPrice, work=area*labor, total=material+work+prep;
  const perArea=total/area, gap=bid==null?null:bid-total;
  if (![total,perArea,quantity,bid/area].every(Number.isFinite) || quantity<=0) throw new Error(w.error);
  const amount=fmt(quantity)+" "+unit;
  const rows=[[w.area,area],[w.coats,coats],[w.method,rate,rateUnit],[w.extra,waste],[w.amount,quantity,unit],
    [w.unitPrice,unitPrice,data.currency+"/"+unit],[w.materials,material],[w.perMaterial,material/area],[w.labor,labor],
    [w.work,work],[w.prep,prep],[w.estimate,total],[w.perArea,perArea],
    ...(bid==null ? [] : [[w.bid,bid],[w.bidRate,bid/area],[w.gap,gap]])];
  return {
    areaSquareMeters:area,quantity,material,total,perArea,gap,primary:money(perArea),primaryLabel:w.perArea,
    secondary:fmt(area)+" m² · "+w.estimate+" "+money(total),
    rawText:amount,costText:money(material),splitText:money(work),layersText:money(prep),
    standardText:money(material/area),conservativeText:bid==null?"":money(bid/area),productText:bid==null?"":money(gap),
    product:{heading:w.compare,copy:w.scope},
    breakdown:[
      fmt(area)+" m² × "+coats+(method==="spread"?" ÷ ":" × ")+fmt(rate)+" "+rateUnit+" × (1 + "+fmt(waste)+"%) = "+amount,
      amount+" × "+money(unitPrice)+"/"+unit+" = "+money(material),
      "("+money(material)+" + "+money(work)+" + "+money(prep)+") ÷ "+fmt(area)+" m² = "+money(perArea)+"/m²",
      ...(bid==null?[]:[w.gap+" · "+money(bid)+" − "+money(total)+" = "+money(gap)])
    ],
    worksheet:{title:bid==null?w.estimate+" · "+money(total):w.bid+" · "+money(bid),note:w.check,rows}
  };
}
