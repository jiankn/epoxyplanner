import { test, expect } from "@playwright/test";
import { getLocalizedSlug, NON_EN_LOCALES } from "../../src/data/i18n/routes.mjs";
import { readFile } from "node:fs/promises";

const pathFor = (lang, key) => `/${getLocalizedSlug(key,lang)}/`;
const field = (page,key) => page.locator(`.calculator-root [name="${key}"]`);
const result = page => page.locator("[data-result-primary]");
const csv = async (page,selector) => {
  const file = page.waitForEvent("download");
  await page.locator(selector).click();
  return readFile(await (await file).path(),"utf8");
};

test.beforeEach(async ({page}) => {
  await page.route("**/*", r => new URL(r.request().url()).hostname==="localhost" ? r.continue() : r.abort());
});

for (const lang of NON_EN_LOCALES) {
  test(`${lang} quick estimates and worked examples survive navigation`, async ({page}) => {
    test.setTimeout(90000);
    const home = pathFor(lang,"");
    for (const [shape,key,value] of [["floor","length","9"],["rectangle","length","120"],["round","diameter","23"]]) {
      await page.goto(home);
      await expect(result(page)).toHaveText("19,26 L");
      await expect(page.locator("[data-assumptions]")).toContainText("4 m²/L");
      await field(page,"shape").selectOption(shape);
      await field(page,key).fill(value);
      const before = await result(page).textContent();
      await page.locator("[data-full-volume-link]").click();
      expect(new URL(page.url()).search).toBe("");
      await expect(result(page)).toHaveText(before);
      if(shape==="floor") {
        await expect(field(page,"surfaceArea")).toHaveValue("54");
        await expect(field(page,"coverageUnit")).toHaveValue("sqm-liter");
        await expect(field(page,"coverageRate")).toHaveValue("4");
      } else await expect(field(page,key)).toHaveValue(value);
    }
    for (const [key,expected] of [["river-table-epoxy-calculator","11,49 L"],["countertop-epoxy-calculator","7,04 L"],["resin-coaster-calculator","254,47 mL"]]) {
      await page.goto(home);
      await page.locator(`.example-grid a[href^="${pathFor(lang,key)}"]`).click();
      await expect(result(page)).toHaveText(expected);
      if (key.startsWith("countertop")) await expect(page.locator("[data-calculation-table] tbody tr")).toHaveCount(7);
      if (key.startsWith("river")) await expect(field(page,"riverMode")).toHaveValue("segment");
    }
  });

  test(`${lang} currency, conversion, CSV and privacy controls`, async ({page}) => {
    test.setTimeout(90000);
    const open = key => page.goto(pathFor(lang,key));
    await open("epoxy-cost-calculator");
    await expect(field(page,"costUnit")).toHaveValue("liters");
    await expect(result(page)).toHaveText(lang==="pt-BR"?/R\$\s*459,00/:/151,20\s*€/);
    await open("epoxy-unit-converter");
    await expect(result(page)).toHaveText(/^0,909.* L$/);
    await field(page,"density").fill("0");
    await expect(page.locator("[data-form-error]")).not.toHaveText("");
    await field(page,"fromUnit").selectOption("cm3");
    await expect(field(page,"density")).toBeHidden();
    await expect(result(page)).toHaveText("0,001 L");
    await open("epoxy-flake-calculator");
    await field(page,"packagePrice").fill("40");
    await expect(page.locator("[data-stat-cost]")).toHaveText(lang==="pt-BR"?/R\$\s*120,00/:/120,00\s*€/);
    await page.locator('[data-pill-name="packageUnit"] [data-value="lb"]').click();
    expect(Number(await field(page,"packageLb").inputValue())).toBeCloseTo(22.0462,3);
    await open("deep-pour-epoxy-calculator");
    await field(page,"maxDepth").fill("2.5");
    await field(page,"maxBatchLiters").fill("4");
    await expect(page.locator("[data-calculation-table] tbody tr")).toHaveCount(2);
    const plan = await csv(page,"[data-download-pour-plan]");
    expect(plan).not.toMatch(/Lift and batch|Mixing batches|Cavity volume|Maximum layer|Verify product|Enter limit/);
    expect(plan).toContain("10,5");
    await open("epoxy-mixing-ratio-guide");
    expect(await csv(page,"[data-scope-export]")).not.toMatch(/Batch count|A per batch|by weight|Each batch/);
    await open("privacy");
    await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
    await page.locator("[data-cookie-open]").first().click();
    await page.locator('.cookie-modal a[href$="#privacy-choices"]').click();
    await expect(page.locator("#privacy-choices")).toBeVisible();
    await expect(page.locator("[data-google-privacy]")).toBeHidden();
    await page.evaluate(() => {
      window.__tcfapi = (_,__,fn) => fn({gdprApplies:true},true);
      window.googlefc.showRevocationMessage = () => { window.revoked = true; };
      window.googlefc.callbackQueue.find(x=>x.CONSENT_API_READY).CONSENT_API_READY();
    });
    await page.locator("[data-google-privacy]").click();
    expect(await page.evaluate(()=>window.revoked)).toBe(true);
  });
}

test("manufacturer presets never inherit a sample price in any market",async({page})=>{
  test.setTimeout(60000);
  for (const lang of NON_EN_LOCALES) {
    await page.goto(pathFor(lang,"deep-pour-epoxy-calculator"));
    for (const [product,unit,size] of [["fathom","gal","1.5"],["flowcast","L","6"]]) {
      await field(page,"pourProduct").selectOption(product);
      await expect(page.locator("[data-pack-unit]")).toHaveValue(unit);
      await expect(page.locator("[data-item=sizeA]")).toHaveValue(size);
      for (const key of ["priceA","priceB"]) await expect(page.locator(`[data-item=${key}]`)).toHaveValue("");
      await expect(page.locator("[data-quote-export]")).toBeDisabled();
      await page.locator("[data-item=priceA]").fill("93");
      await field(page,"length").fill("121");
      await expect(page.locator("[data-item=priceA]")).toHaveValue("93");
    }
  }
});
