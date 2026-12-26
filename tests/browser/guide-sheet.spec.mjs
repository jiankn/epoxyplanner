import {test,expect} from "@playwright/test";
import {getLocalizedSlug, SUPPORTED_LOCALES} from "../../src/data/i18n/routes.mjs";
import {guideTypes} from "../../src/data/i18n/guide-worksheets.mjs";

test.beforeEach(async ({page}) => {
  await page.route("**/*",route => new URL(route.request().url()).hostname==="localhost" ? route.continue() : route.abort());
});

test("guide examples resolve in every language, update and restore without overflow",async ({page})=>{
  test.setTimeout(120000);
  const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  for(const lang of SUPPORTED_LOCALES) {
    for (const [key,id] of Object.entries(guideTypes)) {
      await page.goto("/"+getLocalizedSlug(key,lang)+"/");
      const sheet=page.locator(`[data-sheet="${id}"]`);
      const result=sheet.locator("dl");
      const initial=await result.innerText();
      expect(initial).not.toMatch(/NaN|undefined|Infinity/);
      const field=sheet.locator("input").first();
      await field.fill("");
      await expect(sheet.locator(".sheet-results p")).toBeVisible();
      await expect(sheet.locator("dd:visible")).toHaveCount(0);
      await sheet.locator("button").click();
      await expect.poll(()=>result.innerText()).toBe(initial);
      expect(await sheet.evaluate(el=>el.scrollWidth-el.clientWidth),key+" "+lang).toBeLessThanOrEqual(1);
    }
  }
  expect(errors).toEqual([]);
});

test("coverage uses mass only for a kg kit and reports a real purchase threshold",async({page})=>{
  await page.goto("/es/autores/");
  await page.locator('#check-kit a[href$="#worksheet"]').click();
  const sheet=page.locator("#worksheet");
  const count=sheet.locator('[data-value="count"]');
  await expect(count).toHaveText("2");
  await sheet.locator('[name="area"]').fill("4.2");
  await expect(count).toHaveText("3");
  await sheet.locator('[name="density"]').fill("");
  await expect(count).toBeHidden();
  await sheet.locator("select").selectOption("L");
  await expect(count).toHaveText("2");
  await expect(sheet.locator('[name="density"]')).toBeHidden();
  await sheet.locator('[name="size"]').fill("20");
  await expect(sheet.locator('[data-value="usableArea"]')).toHaveText("9,091 m²");
  await sheet.locator("button").click();
  await expect(sheet.locator('[name="density"]')).toHaveValue("1.1");
  await expect(sheet.locator('[name="density"]')).toBeVisible();
});

test("infeasible layers, example quote and local price links use the visible scenario",async ({page})=>{
  await page.goto("/de/epoxidharz-giesshoehe-trocknungszeit/");
  await expect(page.locator("#cure-times")).toContainText("Sikafloor-263");
  await page.locator('#worksheet [name="limit"]').fill("2.9");
  await expect(page.locator('[data-value="impossible"]')).toHaveText("12 mm");
  await expect(page.locator('[data-value="lifts"]')).toBeHidden();
  await page.goto("/garage-floor-epoxy-calculator/");
  await page.locator("#advertised-price a").click();
  await expect(page.locator("#project-check dl")).toContainText("A saves24 USD");
  await page.goto("/es/");
  await page.locator('.example-grid a[href*="budget"]').click();
  await expect(page.locator('[name="surfaceArea"]')).toHaveValue("36");
  await expect(page.locator('[name="primerPrice"]')).toHaveValue("60");
  await expect(page.locator("[data-result-primary]")).toHaveText(/1.?046,00/);
});

test("metric rates survive the US toggle and legacy area-per-gallon links",async({page})=>{
  await page.goto("/fr/");
  await page.locator(".instant-settings summary").click();
  await page.locator('[name="coverageRate"]').fill("5");
  await page.locator('[name="unit"]').selectOption("imperial");
  await expect(page.locator("[data-assumptions]")).toContainText("ft²/gal");
  await page.locator('[name="unit"]').selectOption("metric");
  await expect(page.locator("[data-result-primary]")).toHaveText("15,41 L");
  await page.locator("[data-full-volume-link]").click();
  await expect(page.locator("[data-result-primary]")).toHaveText("15,41 L");
  await page.goto("/es/consumo-resina-epoxi-por-m2/#quick=from=quick&unit=metric&length=6&width=6&coverageRate=14.86&coats=2&wastePct=7");
  await expect(page.locator("[data-result-primary]")).toHaveText("19,63 L");
});
