import { getLocalizedSlug } from "../data/i18n/routes.mjs";
import { readFileSync } from "node:fs";
import { projects } from "../data/project-checks.mjs";
import { labels, checked } from "../data/label-library.mjs";
import { evaluateCheck } from "../assets/check-math.js";

const lessons = JSON.parse(readFileSync(new URL("../data/lessons.json",import.meta.url),"utf8"));
const replay = {
  river: ["/river-table-epoxy-calculator/?example=segmented#calculator", "Load the 3, 5 and 7 in measurements"],
  counter: ["/countertop-epoxy-calculator/?example=kitchen#calculator", "Load the L-shaped kitchen"],
  mold: ["/resin-mold-calculator/?example=six#calculator","Load six equal cavities"],
  coverage: ["/epoxy-coverage-calculator/?example=liter#calculator","Try 1 L at 1 mm"],
  cobertura: ["/es/consumo-resina-epoxi-por-m2/?example=liter#calculator","Probar 1 L a 1 mm"],
  ratio: ["/epoxy-mixing-ratio-guide/?example=fathom#calculator","Load the 144 g weight example"]
};
function renderFilm(clip,t){
  const [name,...steps]=lessons[clip];
  const spanish=clip==="cobertura";
  const action=replay[clip];
  return `<div class="check-film" id="project-video">
    <div><div class="film-player">
      <video width="1920" height="1080" controls playsinline preload="none" poster="/assets/lessons/${escape(clip)}.webp" src="/assets/lessons/${escape(clip)}.mp4" aria-label="${escape(name)}"></video>
      <button type="button" class="film-play" hidden aria-label="${spanish?"Reproducir":"Play"} · ${escape(name)}"><svg aria-hidden="true" viewBox="0 0 32 32" width="26" height="26"><path d="M8 3v26l21-13Z" fill="currentColor"/></svg></button>
    </div><p class="film-caption" hidden></p></div>
    <div><small>${spanish?"Animación":"Illustrated example"} · 0:32</small><h3>${escape(name)}</h3>
    <details><summary>${t[15]}</summary><ol>${steps.map((s,i)=>{
      const [heading,caption]=s.split("|");
      return `<li><button type="button" data-seek="${8*i}" hidden>0:${String(8*i).padStart(2,"0")}</button><span><b>${escape(heading)}</b> ${escape(caption)}</span></li>`;
    }).join("")}</ol></details>
    ${action?`<a class="film-apply" href="${escape(action[0])}">${escape(action[1])} →</a>`:'<button type="button" class="film-apply" data-replay hidden>Load video example ↑</button>'}</div></div>`;
}
const copy = {
  en:["Project check","Edit example","Use my estimate","Reset example","Check every field and the units. Use whole counts and compatible amounts.","Print / PDF","Save on device","Copy scenario link","Recorded result","Saved checks","Delete","Open","Saved on this browser only.","Copy this link","Source","Video steps","Example inputs · edit separately from the calculator.","Saved","Link copied","Unavailable","Actual minus estimate","Download history","Enter the observed value using the first result’s unit. Leave blank for a plan."],
  pt:["Comparação","Editar exemplo","Usar estimativa","Restaurar","Confira os valores e as unidades.","Imprimir / PDF","Salvar no dispositivo","Copiar link","Valor observado","Histórico","Excluir","Abrir","Salvo apenas neste navegador.","Copie o link","Fonte","Etapas","Exemplo independente da calculadora.","Salvo","Link copiado","Indisponível","Real menos previsto","Baixar histórico","Use a unidade do primeiro resultado. Deixe em branco para uma previsão."],
  es:["Comparación","Editar ejemplo","Usar mi cálculo","Restablecer","Revisa los valores y unidades.","Imprimir / PDF","Guardar en el dispositivo","Copiar enlace","Valor real","Historial","Eliminar","Abrir","Solo se guarda en este navegador.","Copia el enlace","Fuente","Pasos del vídeo","Ejemplo independiente de la calculadora.","Guardado","Enlace copiado","No disponible","Real menos previsto","Descargar historial","Usa la unidad del primer resultado. Deja el campo vacío para una estimación."],
  fr:["Comparaison","Modifier","Utiliser mon calcul","Réinitialiser","Vérifiez les valeurs et les unités.","Imprimer / PDF","Enregistrer ici","Copier le lien","Valeur mesurée","Historique","Supprimer","Ouvrir","Enregistrement local uniquement.","Copiez le lien","Source","Étapes","Exemple indépendant du calculateur.","Enregistré","Lien copié","Indisponible","Réel moins prévu","Exporter les données","Utilisez l’unité du premier résultat. Laissez vide pour une estimation."],
  de:["Projektvergleich","Beispiel bearbeiten","Meine Schätzung übernehmen","Zurücksetzen","Prüfe alle Werte und Einheiten.","Drucken / PDF","Lokal speichern","Link kopieren","Gemessener Wert","Verlauf","Löschen","Öffnen","Nur in diesem Browser gespeichert.","Link kopieren","Quelle","Schritte","Beispiel unabhängig vom Rechner.","Gespeichert","Link kopiert","Nicht verfügbar","Ist minus Soll","Verlauf exportieren","Verwende die Einheit des ersten Ergebnisses. Für eine Planung leer lassen."],
  it:["Confronto","Modifica esempio","Usa la mia stima","Ripristina","Verifica tutti i valori e le unità.","Stampa / PDF","Salva sul dispositivo","Copia link","Valore reale","Cronologia","Elimina","Apri","Salvato solo in questo browser.","Copia il link","Fonte","Passaggi","Esempio indipendente dal calcolatore.","Salvato","Link copiato","Non disponibile","Reale meno stimato","Scarica cronologia","Usa l’unità del primo risultato. Lascia vuoto per una stima."]
};
const escape = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'", "&#39;");
const link=(p,text=p.product)=>{
  if (new URL(p.url).protocol !== "https:") throw new Error("Invalid manufacturer URL");
  return `<a href="${escape(p.url)}" rel="noopener" target="_blank">${escape(text)}</a>`;
};

const references = {
  "TotalBoat TableTop": "2 qt · 1 / 2 US gal · ¼ in ≈ 6,4 ft²/US gal",
  "TotalBoat Fathom": "1,5 / 3 / 6 US gal (A+B)",
  "EcoPoxy FlowCast": "FlowCast ≠ FlowCast SPR",
  "MAS Table Top Pro": "⅛–¼ in · FAQ",
  "MAS Deep Pour": "Deep Pour ≠ Deep Pour X",
  "WEST SYSTEM 105 / 206": "105/206 · 5,36:1 ≠ 5:1",
  "ArtResin": "A = B (mL) · ≈ ⅛ in",
  "Stone Coat Countertop Epoxy": "Countertop Epoxy · FAQ",
  "Promise Table Top": "⅛–¼ in · A = B (mL)",
  "Superclear Liquid Glass 2:1 · bulk": "9 / 15 / 21 US gal",
  "Sikafloor-263 SL N": "GB 02.02 (2020) · A+B · 23 °C",
  "Sikafloor-150 Plus": "FR 01.03 (2025) · A+B",
  "Sikafloor-151": "FR 12.01 (2023) · A+B · 23 °C",
  "Diamont · 3.6 kg": "3,6 kg / 6 m² ≈ 0,60 kg/m²"
};
export function densityChoices(locale){
  const title=({"pt-BR":"Usar densidade da mistura",es:"Usar la densidad de la mezcla",fr:"Utiliser la masse volumique du mélange",de:"Mischdichte übernehmen",it:"Usa la densità della miscela"})[locale]||"Use mixed density";
  return `<details class="density-choices"><summary>${escape(title)}</summary>
    ${labels.filter(p=>p.density).map(p=>`<div>${link(p)} <button type="button" data-density="${p.density}">${p.density.toLocaleString(locale||"en")} kg/L</button></div>`).join("")}</details>`;
}
const labelTableCopy = {
  en: {
    heading: "Product label reference",
    intro: (c) => `Checked ${c}. Ratios are resin A to hardener B. A dash means no verified preset here. Use the current sheet for your exact product and region. Mixed density is in kg/L.`,
    presetsNote: "Choose a ratio to load it into the calculator. Switching between weight and volume clears the total so you can enter a new amount.",
    headers: ["Product & source", "Volume", "Weight", "kg/L", "Scope"],
    useRatio: (p, b, v) => `Use ${p} ${escape(b)} ratio ${v}`,
    footerLink: "Use these ratios in the mixing calculator →"
  },
  "pt-BR": {
    heading: "Referência de rótulos e fichas técnicas",
    intro: (c) => `Verificado em ${c}. As proporções indicam resina A para endurecedor B. Um traço indica ausência de predefinição verificada. Consulte sempre a ficha técnica atual do seu produto. Densidade da mistura em kg/L.`,
    presetsNote: "Escolha uma proporção para carregar na calculadora. Alternar entre peso e volume limpa o total para informar um novo valor.",
    headers: ["Produto e fonte", "Volume", "Peso", "kg/L", "Escopo"],
    useRatio: (p, b, v) => `Usar proporção ${v} de ${p}`,
    footerLink: "Usar estas proporções na calculadora de mistura →"
  },
  es: {
    heading: "Referencia de etiquetas y fichas técnicas",
    intro: (c) => `Verificado el ${c}. Las proporciones indican resina A frente a endurecedor B. Un guion significa que no hay ajuste verificado. Consulta siempre la ficha actual de tu producto. Densidad de mezcla en kg/L.`,
    presetsNote: "Elige una proporción para cargarla en la calculadora. Cambiar entre peso y volumen reinicia el total para introducir una nueva cantidad.",
    headers: ["Producto y fuente", "Volumen", "Peso", "kg/L", "Ámbito"],
    useRatio: (p, b, v) => `Usar proporción ${v} de ${p}`,
    footerLink: "Usar estas proporciones en la calculadora de mezcla →"
  },
  fr: {
    heading: "Référence des fiches techniques fabricants",
    intro: (c) => `Vérifié le ${c}. Les ratios expriment la résine A pour le durcisseur B. Un tiret indique l’absence de préréglage vérifié. Référez-vous toujours à la fiche technique actuelle de votre produit. Masse volumique en kg/L.`,
    presetsNote: "Cliquez sur un ratio pour le charger dans le calculateur. Passer du poids au volume réinitialise le total pour saisir une nouvelle quantité.",
    headers: ["Produit et source", "Volume", "Poids", "kg/L", "Usage"],
    useRatio: (p, b, v) => `Utiliser le ratio ${v} de ${p}`,
    footerLink: "Utiliser ces ratios dans le calculateur de dosage →"
  },
  de: {
    heading: "Referenz aus Hersteller-Datenblättern",
    intro: (c) => `Geprüft am ${c}. Die Verhältnisse geben Harz A zu Härter B an. Ein Strich bedeutet keine geprüfte Vorgabe. Nutze stets das aktuelle Datenblatt deines Produkts. Mischdichte in kg/L.`,
    presetsNote: "Wähle ein Verhältnis, um es in den Rechner zu laden. Beim Wechsel zwischen Gewicht und Volumen wird die Gesamtmenge zurückgesetzt.",
    headers: ["Produkt & Quelle", "Volumen", "Gewicht", "kg/L", "Hinweis"],
    useRatio: (p, b, v) => `Verhältnis ${v} von ${p} übernehmen`,
    footerLink: "Diese Verhältnisse im Mischungsrechner nutzen →"
  },
  it: {
    heading: "Riferimento schede tecniche produttori",
    intro: (c) => `Verificato il ${c}. I rapporti indicano resina A su catalizzatore B. Un trattino indica assenza di preset verificato. Controlla sempre la scheda tecnica aggiornata del tuo prodotto. Densità della miscela in kg/L.`,
    presetsNote: "Scegli un rapporto per caricarlo nel calcolatore. Passare da peso a volume azzera il totale per inserire una nuova quantità.",
    headers: ["Prodotto e fonte", "Volume", "Peso", "kg/L", "Ambito"],
    useRatio: (p, b, v) => `Usa il rapporto ${v} di ${p}`,
    footerLink: "Usa questi rapporti nel calcolatore di dosaggio →"
  }
};

export function labelTable(presets=false, locale="en"){
  const c = labelTableCopy[locale] || labelTableCopy.en;
  return `<section class="label-library" id="label-library">
    <h2>${c.heading}</h2><p>${c.intro(checked)}</p>
    ${presets?`<p>${c.presetsNote}</p>`:""}
    <div class="label-scroll" tabindex="0"><table><thead><tr>${c.headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead>
    <tbody>${labels.map(p=>`<tr><th>${link(p)}</th>${["volume","weight"].map(b=>`<td>${!p[b]?"—":presets?`<button type="button" data-apply="${escape(p[b])}" data-basis="${escape(b)}" aria-label="${escape(c.useRatio(p.product, b, p[b]))}">${escape(p[b].replace(".",locale==="en"?".":","))} ↗</button>`:escape(p[b].replace(".",locale==="en"?".":","))}</td>`).join("")}<td>${p.density?.toLocaleString(locale)||"—"}</td><td>${escape(locale==="en"?p.note:references[p.product] || "—")}</td></tr>`).join("")}</tbody></table></div>
    ${presets?"":`<a href="/${getLocalizedSlug("epoxy-mixing-ratio-guide", locale)}/#label-library">` + c.footerLink + '</a>'}
    </section>`;
}
function evidence(id) {
  const sika=labels.filter(p=>p.density);
  if(id==="river")return '<p class="field-note"><b>Published build</b> · <a href="https://learn.adafruit.com/glowing-neopixel-resin-river-table/table-build">Adafruit’s 36 in square table</a> reportedly took about 4 gal. The channel shape and finishing work differ between builds, so this is context only, not a rate per square foot.</p>';
  if(id==="es")return `<p class="field-note"><b>Dato publicado</b> · ${link(labels.at(-1),"Diamont")} informa que usó 3,6 kg en 6 m² de taller. Son unos 0,60 kg/m² en ese caso. Sin densidad y espesor comparables no se puede convertir ese dato en una regla por litro.</p>`;
  if(id==="ratio")return `<p class="field-note">Example source · ${link(labels.find(p=>p.product==="TotalBoat Fathom"))}. <a href="#label-library">Compare product ratios ↓</a></p>`;
  if(id==="pt"||id==="fr")return `<p class="field-note">${id==="pt"?"Dados de referência · fichas francesas":"Fiches françaises · densité du mélange"} · ${sika.slice(1).map(p=>link(p)+" ≈ "+String(p.density).replace(".",",")+" kg/L").join(" · ")}</p>`;
  return "";
}
const quoteModes=`<div class="check-controls quote-modes" id="repair-length" role="group" aria-label="How does B charge for extra work?" hidden>
  <button type="button" data-mode="fixed" aria-pressed="true">Fixed extra</button>
  <button type="button" data-mode="length" aria-pressed="false">Per linear foot</button>
</div>`;
const repairScope=`<p data-repair-scope hidden>Compare prices only if both bids cover the same area, prep, repairs, coating and warranty. A covers all repairs. B charges only for feet over the included length. Ask for revised totals if there’s a minimum, cap or different scope.</p>`;
const repairFields=`<div class="repair-fields" data-repairs hidden>
  <label>B extra ($/linear ft)<input type="number" inputmode="decimal" min="0" step="0.0001" value="10"></label>
  <label>Included in B (ft)<input type="number" inputmode="decimal" min="0" step="0.0001" value="0"></label>
  <label>Measured repair (ft)<input type="number" inputmode="decimal" min="0" step="0.0001" value="35"></label>
  <div class="check-controls" role="group" aria-label="Try a measured repair length">${[10,20,35].map(n=>`<button type="button" data-feet="${n}">${n} ft</button>`).join("")}</div>
</div>`;
const repairQuestion=`<div class="repair-question" hidden>
  <p>How many linear feet of crack repair are included, how will you measure the length, and what do you charge per extra foot? Is there a minimum charge or a cap?</p>
  <button type="button" data-question>Copy question</button><span aria-live="polite"></span>
</div>`;
export function renderCheck(slug, page = null) {
  if((page?.canonicalKey ?? slug)==="epoxy-resin-calculators-by-brand") return labelTable(false, page?.locale);
  if(page?.canonicalKey==="epoxy-mixing-ratio-guide" && page?.locale && page.locale!=="en") return labelTable(true, page.locale);
  const proj=projects[slug];
  if(!proj)return "";
  const {id,title,example,fields,values,clip}=proj;
  const t=copy[id]||copy.en;
  const rows=evaluateCheck(id,values);
  if(!rows)throw new Error("Invalid scenario: "+slug);
  const video=clip?renderFilm(clip,t):"";
  const locale=id==="pt"?"pt-BR":id==="es"?"es":id==="fr"?"fr":id==="de"?"de":id==="it"?"it":"en-US";
  const fmt=(n,u="")=>{
    const money=/USD|R\$|€/.test(u);
    const digits=money?2:Math.abs(n)>0&&Math.abs(n)<0.1?4:Math.abs(n)<1?3:2;
    return new Intl.NumberFormat(locale,{maximumFractionDigits:digits}).format(n);
  };
  return `<section class="project-check" id="project-check" data-check="${escape(id)}" data-words='${escape(JSON.stringify(t))}'>
    <span class="check-kicker">${t[0]}</span><h2>${escape(title)}</h2>${id==="garage"?quoteModes+repairScope:""}<p class="check-example">${escape(example)}</p>
    ${evidence(id)}
    <div class="check-grid">
      <div><div class="check-controls"><button data-live hidden>${t[2]}</button><button data-reset hidden>${t[3]}</button></div>
      <p class="check-note">${t[16]}</p>
      <div class="check-fields">${fields.map((field,i)=>`${id==="garage"&&i===3?repairFields:""}<label>${escape(field)}<input type="number" inputmode="decimal" min="0" step="any" value="${escape(values[i])}" readonly></label>`).join("")}</div></div>
      <div class="check-output">${id==="garage"?'<div class="repair-decision" aria-live="polite" hidden></div>':""}<div class="check-plot"></div>
        <dl aria-live="polite">${rows.map(([key,n,u])=>`<div><dt>${escape(key)}</dt><dd>${fmt(n,u)}${u?" "+u:""}</dd></div>`).join("")}</dl>
      </div>
    </div>
    ${id==="garage"?repairQuestion+'<p class="field-note">Calculated in this browser. Anyone with a scenario link can see the numbers you share.</p>':""}
    <div class="check-actions" hidden>
      <button data-print>${t[5]}</button><button data-share>${t[7]}</button>
      <details><summary>${t[9]}</summary><p>${t[12]} ${t[22]}</p>
      <label><span data-actual-label></span><input type="number" step="any" min="0" data-actual></label>
      <button data-save>${t[6]}</button><button data-history>${t[21]} ↓ CSV</button><div data-records data-clarity-mask="true"></div></details>
      <span role="status"></span><input data-url hidden readonly aria-label="${t[13]}">
    </div>
    ${video}
    ${id==="ratio"?labelTable(true):""}
  </section>`;
}
