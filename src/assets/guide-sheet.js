import { evaluateGuide, shown, validField } from "./guide-math.js";

const sheet = document.querySelector("[data-sheet]");
const form = sheet.querySelector("form");
const fields = [...form.querySelectorAll("input")];
const unit = form.elements.namedItem("basis");
const locale = document.documentElement.lang;

function render() {
  const data = {};
  for (const field of fields) {
    const skip = field.name === "density" && unit?.value === "L";
    field.closest("label").hidden = field.disabled = skip;
    data[field.name] = field.valueAsNumber;
    field.setAttribute("aria-invalid", String(!skip && !validField(field.name, field.valueAsNumber)));
  }
  const result = evaluateGuide(sheet.dataset.sheet, data, unit?.value);
  sheet.querySelector(".sheet-results p").hidden = Boolean(result);
  for (const cell of sheet.querySelectorAll("[data-value]")) {
    const value = result?.[cell.dataset.value];
    cell.parentElement.hidden = value === undefined;
    cell.textContent = value === undefined ? "" : shown(value, locale, cell.dataset.unit);
  }
}

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("input", render);
// Native reset restores the controls only after the event handlers finish.
form.addEventListener("reset", () => requestAnimationFrame(render));
fields.forEach(field => field.readOnly = false);
if (unit) unit.disabled = false;
sheet.querySelector("[type=reset]").hidden = false;
render();
