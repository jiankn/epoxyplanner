import { guideCopy, guideTypes } from "../data/i18n/guide-worksheets.mjs";
import { worksheets, evaluateGuide, shown } from "../assets/guide-math.js";

export function renderGuideSheet(page, escape) {
  const id = guideTypes[page.canonicalKey ?? page.slug];
  if (!id) return "";
  const { prompt, label } = guideCopy(id, page.locale);
  const question = prompt.match(/^(.+?\?) (.+)$/);
  const text = key => escape(label(key)[0]);
  const { defaults } = worksheets[id];
  const results = evaluateGuide(id, defaults);
  const unitSwitch = id === "coverage" ? `<label>${text("unit")}
    <select name="basis" disabled><option>kg</option><option>L</option></select></label>` : "";
  const inputs = Object.entries(defaults).map(([key, value]) => {
    const [name, unit] = label(key);
    return `<label>${escape(name)}${unit ? " (" + escape(unit) + ")" : ""}
      <input type="number" name="${key}" min="0" step="any" inputmode="decimal" value="${value}" required readonly></label>`;
  });
  const rows = Object.keys(results);
  if (id === "layers") rows.push("impossible");
  return `<section class="guide-sheet section" id="worksheet" data-sheet="${id}" aria-labelledby="sheet-title">
    <div class="sheet-head"><h2 id="sheet-title">${question ? escape(question[1]) : text("edit")}</h2>
      <button type="reset" form="guide-inputs" hidden>${text("reset")}</button></div>
    <p>${escape(question?.[2] || prompt)}</p>
    <div class="sheet-body">
      <form id="guide-inputs" novalidate>${unitSwitch}${inputs.join("")}</form>
      <div class="sheet-results" aria-live="polite" aria-atomic="true">
        <p hidden>${text("error")}</p>
        <dl>${rows.map(key => {
          const [name, unit] = label(key);
          const active = key in results;
          return `<div${active ? "" : " hidden"}><dt>${escape(name)}</dt>
            <dd data-value="${key}" data-unit="${escape(unit)}">${active ? escape(shown(results[key],page.numberLocale || "en-US",unit)) : ""}</dd></div>`;
        }).join("")}</dl>
      </div>
    </div>
  </section>`;
}
