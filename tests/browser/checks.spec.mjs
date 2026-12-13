import {test,expect} from "@playwright/test";
test.beforeEach(async({page})=>{
  await page.route("**/*",route=>new URL(route.request().url()).hostname==="localhost"?route.continue():route.abort());
});
test("quote scenario, optional actual, private history, share and report",async({page})=>{
  await page.goto("/garage-floor-epoxy-calculator/");
  const section=page.locator("#project-check");
  await expect(section.locator("dl")).toContainText("150 USD");
  const extra=section.locator(".check-fields input").last();
  await extra.fill("");
  await expect(section.locator("[data-print]")).toBeDisabled();
  await extra.fill("200");
  await expect(section.locator("dl")).toContainText("Same total");
  await section.locator(".check-actions summary").click();
  await section.locator("[data-actual]").fill("2320");
  await section.locator("[data-save]").click();
  await page.reload();
  await section.locator(".check-actions summary").click();
  await expect(section.locator("[data-records]")).toContainText("Actual minus estimate 20");
  await section.locator("[data-records] button").first().click();
  await expect(extra).toHaveValue("200");
  await page.evaluate(()=>{window.print=()=>{}});
  await section.locator("[data-print]").click();
  await expect(page.locator("#project-report")).toContainText("Same total");
  await page.evaluate(()=>window.dispatchEvent(new Event("afterprint")));
  await section.locator("[data-records] button").last().click();
  await expect(section.locator("[data-records]")).toBeEmpty();
  await page.goto("/garage-floor-epoxy-calculator/#check=500,3000,2000,900");
  await expect(section.locator("dl")).toContainText("100 USD");
});
test("volume and mass presets never reuse a total across bases",async({page})=>{
  await page.goto("/epoxy-mixing-ratio-guide/");
  await page.locator('[data-apply="100:44"]').first().click();
  await expect(page.locator('[name="quantity"]')).toHaveValue("");
  await page.locator('[name="quantity"]').fill("144");
  await expect(page.locator("[data-result-primary]")).toHaveText("100 g + 44 g");
  await page.evaluate(()=>{window.print=()=>{}});
  await page.locator(".project-records > summary").click();
  await page.locator("[data-project-print]").click();
  const rows=page.locator("#project-report table").last().locator("tr");
  await expect(rows).toHaveCount(10);
  await expect(rows.nth(5).locator("td")).toHaveText(["A per batch","100"]);
  await expect(rows.nth(6).locator("td")).toHaveText(["B per batch","44"]);
  await page.evaluate(()=>window.dispatchEvent(new Event("afterprint")));
  await page.locator('[data-apply="2:1"]').first().click();
  await expect(page.locator('[name="quantity"]')).toHaveValue("");
  await page.locator('[name="quantity"]').fill("300");
  await expect(page.locator("[data-result-primary]")).toHaveText("200 mL + 100 mL");
});
test("lesson is on demand with readable steps; live area feeds the check",async({page})=>{
  const videos=[];
  page.on("request",req=>{if(req.url().endsWith(".mp4"))videos.push(req.url())});
  await page.goto("/garage-floor-epoxy-calculator/");
  expect(videos).toHaveLength(0);
  await page.locator('form.calculator-root [name="length"]').first().fill("25");
  await page.locator("[data-live]").click();
  await expect(page.locator(".check-fields input").first()).toHaveValue("500");
  await expect(page.locator(".check-film li")).toHaveCount(4);
  const src=await page.locator(".check-film video").getAttribute("src");
  const response=await page.request.get(src,{headers:{Range:"bytes=0-99"}});
  expect(response.status()).toBe(206);
  expect((await response.body()).length).toBe(100);
});
test("project history reopens the geometry, pack choices, report and actual use",async({page})=>{
  await page.goto("/river-table-epoxy-calculator/?example=segmented");
  await page.locator("[data-add-segment]").click();
  await page.locator('[name="segmentWidth4"]').fill("6");
  await page.locator('[data-item="priceA"]').fill("104");
  const value=await page.locator("[data-result-primary]").textContent();
  const log=page.locator(".project-records");
  await log.locator(":scope > summary").click();
  await log.locator('input[type="text"]').fill("Workshop mock-up");
  await log.locator('.record-fields input[type="number"]').fill("21.5");
  await log.locator("[data-project-save]").click();
  await page.goto("/river-table-epoxy-calculator/");
  await log.locator(":scope > summary").click();
  await log.getByRole("button",{name:"Restore"}).click();
  await expect(page.locator("[data-result-primary]")).toHaveText(value);
  await expect(page.locator('[name="segmentWidth4"]')).toHaveValue("6");
  await expect(page.locator('[data-item="priceA"]')).toHaveValue("104");
  await expect(log.locator("output")).toContainText("21.5 L");
  await log.locator("[data-limits] summary").click();
  await expect(log.locator("[data-limits] tr")).toHaveCount(5);
  await page.evaluate(()=>{window.print=()=>{}});
  await log.locator("[data-project-print]").click();
  await expect(page.locator("#project-report")).toContainText("Workshop mock-up");
  await expect(page.locator("#project-report")).toContainText(value);
  await page.evaluate(()=>window.dispatchEvent(new Event("afterprint")));
  await log.getByRole("button",{name:"Delete"}).click();
  await expect(log.locator("section")).toBeHidden();
});
test("lesson inputs reproduce the displayed examples and densities come from labels",async({page})=>{
  for(const [path,result] of [
    ["epoxy-coverage-calculator/?example=liter","1 m²"],
    ["resin-mold-calculator/?example=six","231 mL"],
    ["epoxy-mixing-ratio-guide/?example=fathom","100 g + 44 g"],
    ["river-table-epoxy-calculator/?example=segmented","5.14 gal"]
  ]){
    await page.goto("/"+path);
    await expect(page.locator("[data-result-primary]")).toHaveText(result);
  }
  await page.goto("/fr/quantite-resine-epoxy-par-m2/?coverageGoal=stock");
  await page.locator(".density-choices summary").click();
  await page.locator('[data-density="1.47"]').click();
  await expect(page.locator('[name="stockDensity"]')).toHaveValue("1.47");
});
test("chapter selection and paused transcript work with hidden steps",async({page})=>{
  await page.goto("/river-table-epoxy-calculator/");
  const video=page.locator("#project-video video");
  test.skip(!(await video.evaluate(v=>v.canPlayType('video/mp4; codecs="avc1.42E01E"'))),"Chromium lacks H.264");
  await page.locator("#project-video summary").click();
  await page.locator('[data-seek="16"]').click();
  await expect.poll(()=>video.evaluate(v=>v.currentTime)).toBeGreaterThan(16);
  await page.locator("#project-video summary").click();
  await video.evaluate(v=>v.pause());
  await expect(page.locator(".film-caption")).toContainText("1,080");
});
