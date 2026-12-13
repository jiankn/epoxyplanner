import { test, expect } from "@playwright/test";
import { pages } from "../../src/data/publication.mjs";
import { readFile } from "node:fs/promises";

test.beforeEach(async ({page}) => {
  await page.route("**/*", route => new URL(route.request().url()).hostname === "localhost" ? route.continue() : route.abort());
});
const primary = page => page.locator("[data-result-primary]");
const field = (page,key) => page.locator('.calculator-root [name="'+key+'"]');
const set = async (page,key,value) => field(page,key).fill(String(value));
const pill = (page,key,value) => page.locator('[data-pill-name="'+key+'"] [data-value="'+value+'"]').click();

test("home loads a single responsive hero within the image budget", async ({page}) => {
  const requests = [];
  page.on("request", request => {
    if (request.url().includes("/assets/images/blue-resin")) requests.push(request.url());
  });
  await page.goto("/");
  const src = await page.locator(".slabs").evaluate(async img => {
    await img.decode();
    return img.currentSrc;
  });
  expect(requests).toEqual([src]);
  const bytes = await page.evaluate(url => performance.getEntriesByName(url)[0].encodedBodySize, src);
  expect(bytes).toBeGreaterThan(0);
  expect(bytes).toBeLessThan(page.viewportSize().width <= 800 ? 80000 : 120000);
});

test("tabletop illustration and mixing metadata match their tools", async ({page}) => {
  await page.goto("/table-top-epoxy-calculator/");
  const image = page.locator('img[src="/assets/images/table-top-coat.svg"]');
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(img => img.decode());
  const liters = 60 * 30 / 8 * 0.016387064;
  const caption = page.locator(".visual-guide figcaption");
  await expect(caption).toContainText(liters.toFixed(2) + " L");
  await expect(caption).toContainText(Math.round(liters * 0.05 * 1000) + " mL");
  await expect(page.locator("main")).not.toContainText("Countertop takeoff rule");
  await page.goto("/epoxy-mixing-ratio-guide/");
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    await expect(page.locator(selector)).toHaveAttribute("content", /by volume or weight/);
  }
});

test("privacy choices work without Google and reopen an applicable Google message", async ({page}) => {
  await page.goto("/epoxy-calculator/#privacy-choices");
  const modal = page.locator("#privacy-choices");
  const change = modal.locator("[data-google-privacy]");
  await expect(modal).toBeVisible();
  await expect(change).toBeHidden();
  await expect(modal.locator('a[href="/privacy/"]')).toBeVisible();
  await page.evaluate(() => {
    window.googlefc.showRevocationMessage = () => { window.revocations = (window.revocations || 0) + 1; };
    window.__tcfapi = (command, version, listener) => {
      if (command === "addEventListener") window.notifyConsent = listener;
    };
    window.googlefc.callbackQueue.find(item => item.CONSENT_API_READY).CONSENT_API_READY();
    window.notifyConsent({gdprApplies:false}, true);
  });
  await expect(change).toBeHidden();
  await page.evaluate(() => window.notifyConsent({gdprApplies:true}, true));
  await change.click();
  await expect(modal).toBeHidden();
  expect(await page.evaluate(() => window.revocations)).toBe(1);
});

test("home carries project and unit into a working tool", async ({page})=>{
  await page.goto("/");
  await expect(primary(page)).toHaveText("5.35 gal");
  for (const k of ["length","width"]) await set(page,k,24);
  await expect(primary(page)).toHaveText("7.7 gal");
  await field(page,"unit").selectOption("metric");
  const metric = await primary(page).textContent();
  await page.locator("[data-full-volume-link]").click();
  await expect(primary(page)).toHaveText(metric);
  await expect(field(page,"length")).toHaveValue("7.3152");
  await page.goto("/");
  await field(page,"shape").selectOption("round");
  await set(page,"diameter",16);
  const round = await primary(page).textContent();
  await page.locator("[data-full-volume-link]").click();
  await expect(primary(page)).toHaveText(round);
  await expect(field(page,"diameter")).toHaveValue("16");
});

test("shape consolidation preserves shape, labels and physical volume",async ({page})=>{
  for (const [slug,shape,name,volume] of [["sphere","sphere","diameterSphere","549.14 mL"],["cube","cube","sideLength","1.05 L"],["cylinder","round","diameter",""]]) {
    await page.goto("/"+slug+"-resin-calculator/");
    await expect(field(page,"shape")).toHaveValue(shape);
    await page.reload();
    await expect(field(page,"shape")).toHaveValue(shape);
    await set(page,name,4);
    if(volume) await expect(page.locator("[data-stat-raw]")).toContainText(volume);
    await pill(page,"unit","metric");
    await expect(field(page,name)).toHaveValue("10.16");
    if(shape==="sphere") await expect(primary(page)).toHaveText("593.07 mL");
    if(shape==="cube") await expect(primary(page)).toHaveText("1.13 L");
    await pill(page,"unit","imperial");
    await expect(field(page,name)).toHaveValue("4");
  }
});

test("no hidden ratio field overrides the measured quantities",async ({page})=>{
  await page.goto("/epoxy-mixing-ratio-guide/");
  await expect(field(page,"ratioA")).toHaveCount(1);
  for(const [ratio,out] of [[1,"150 mL + 150 mL"],[3,"225 mL + 75 mL"]]){
    await set(page,"ratioA",ratio);
    await expect(primary(page)).toHaveText(out);
    await expect(page.locator("[data-sticky-primary]")).toHaveText(out);
  }
  await field(page,"mixUnit").selectOption("g");
  await set(page,"quantity",290);
  await set(page,"ratioA",100);
  await set(page,"ratioB",45);
  await expect(primary(page)).toHaveText("200 g + 90 g");
  await set(page,"ratioB",0);
  await expect(primary(page)).toHaveText("--");
});

test("four homepage examples match the actual calculators",async ({page})=>{
  for(const [name,output] of [["garage","$1,600.00 – $4,000.00"],["kitchen","1.62 gal"],["segmented","5.14 gal"],["garage-basement","$4,650"]]){
    await page.goto("/");
    await page.locator('.home-examples a[href*="example='+name+'#"]').first().click();
    await expect(primary(page)).toHaveText(output);
    if (name==="garage") {
      await page.locator("[data-carry-floor-area]").first().click();
      await expect(primary(page)).toHaveText("5.35 gal");
      await page.goto("/");
      await page.locator('.home-examples a[href*="/epoxy-floor-coverage-calculator/?example=garage#"]').first().click();
      await expect(primary(page)).toHaveText("5.35 gal");
      await expect(field(page,"kitSize")).toHaveValue("3");
    }
    if (name==="kitchen") {
      await expect(page.locator("[data-calculation-table]")).toContainText("19.25 ft²");
      await set(page,"cutoutWidth",150);
      await expect(page.locator("#material-plan")).toBeHidden();
    }
    if(name==="segmented") await expect(page.locator("[data-stat-layers]")).toContainText("6 mixing batches");
  }
});

test("quote compares package prices and exports the same numbers",async ({page})=>{
  await page.goto("/epoxy-floor-coverage-calculator/?sizePreset=20x20");
  await expect(page.locator("[data-pack=A]")).toContainText("0.65 gal");
  await expect(page.locator(".plan-bottom")).toContainText("$54.00");
  const download = page.waitForEvent("download");
  await page.locator("[data-quote-export]").click();
  const csv = await readFile(await (await download).path(),"utf8");
  expect(csv).toContain('"420"');
  expect(csv).toContain('"474"');
  await page.locator('[data-item=priceA]').fill("");
  await expect(page.locator("[data-quote-export]")).toBeDisabled();
  await set(page,"wastePct",-2);
  await expect(page.locator("#material-plan")).toBeHidden();
});

async function csv(page,selector) {
  const download=page.waitForEvent("download");
  await page.locator(selector).click();
  return readFile(await (await download).path(),"utf8");
}

test("garage BOM, rates and coating follow the resized project",async({page})=>{
  await page.goto("/garage-floor-epoxy-calculator/?example=garage");
  const items=page.locator("[data-sheet=materials]");
  const bids=page.locator("[data-sheet=bids]");
  await page.locator("[data-open-sheet=materials]").click();
  await page.locator("[data-open-sheet=bids]").click();
  await expect(items.locator("[data-layer=flakes] output")).toContainText("55 lb");
  await expect(bids.locator("[data-bid-a]")).toHaveText("$2,300.00");
  await expect(bids.locator("[data-bid-b]")).toHaveText("$2,850.00");
  await field(page,"sizePreset").selectOption("24x24");
  await expect(page.locator(".plan-required")).toContainText("7.7 gal");
  await expect(items.locator("[data-base-out]")).toContainText("3 × 3 gal");
  await expect(items.locator("[data-layer=flakes] output")).toContainText("79.2 lb");
  await expect(bids.locator("[data-bid-a]")).toHaveText("$3,312.00");
  await expect(bids.locator("[data-summary]")).toContainText("$792.00");
  expect(await csv(page,"[data-sheet=bids] button")).toContain('"3312","4104"');
  expect(await csv(page,"[data-sheet=materials] button")).toContain('"79.2"');
  await page.locator('[data-floor="primerPrice"]').fill("");
  await expect(items.locator("button")).toBeDisabled();
  await page.locator('[data-floor="A0"]').fill("");
  await expect(bids.locator("button")).toBeDisabled();
  await page.locator('[data-item="rate"]').fill("180");
  await page.locator("[data-carry-floor-area]").first().click();
  await expect(field(page,"floorArea")).toHaveValue("576");
  await expect(field(page,"coverageRate")).toHaveValue("180");
  await expect(primary(page)).toHaveText("6.85 gal");
});

test("batch basis change requires label values and batches reconcile",async({page})=>{
  await page.goto("/epoxy-mixing-ratio-guide/");
  await page.locator("[data-mix=weight]").click();
  await expect(page.locator("[data-scope]")).toContainText("100 g A + 45 g B");
  expect(await csv(page,"[data-scope-export]")).toContain('"100","45","2","100","45","200","90","290"');
  await field(page,"mixUnit").selectOption("mL");
  await expect(page.locator("[data-scope]")).toBeHidden();
  await expect(field(page,"ratioB")).toHaveValue("");
  await page.locator("[data-mix=volume]").click();
  await set(page,"batchCount",3);
  await expect(page.locator("[data-scope]")).toContainText("50 mL A + 50 mL B");
  await set(page,"batchCount","1.2");
  await expect(primary(page)).toHaveText("--");
});

test("localized mass, volume, material price and kit export",async({page})=>{
  for(const [slug,cost] of [["pt-br/consumo-resina-epoxi-por-m2",1346.4],["es/consumo-resina-epoxi-por-m2",443.52],["fr/quantite-resine-epoxy-par-m2",443.52],["it/consumo-resina-epossidica-m2",443.52]]) {
    await page.goto("/"+slug+"/");
    await page.locator("form a[href*='example=sika']").click();
    await expect(primary(page)).toHaveText("15,84 L");
    await expect(page.locator("[data-result-secondary]")).toContainText("22,176 kg");
    await expect(page.locator("[data-pack=A]")).toContainText("4,16 L");
    expect(await csv(page,"[data-quote-export]")).toContain('"'+cost+'"');
    await set(page,"density","0.7");
    await expect(primary(page)).toHaveText("31,68 L");
    await set(page,"massRate","");
    await expect(page.locator("[data-material-plan]")).toBeHidden();
  }
});

test("German ES-10 base coat uses the density of the Plus formulation",async({page})=>{
  await page.goto("/de/epoxidharz-verbrauch-pro-m2/");
  await page.locator("form a[href*='example=sika']").click();
  await expect(field(page,"density")).toHaveValue("1.48");
  await expect(primary(page)).toHaveText(/14,98[4]? L/);
  await expect(page.locator("[data-result-secondary]")).toContainText("22,176 kg");
});

test("budget keeps flake area separate, restores data and exports",async({page})=>{
  await page.goto("/epoxy-flooring-cost-calculator/?example=garage-basement");
  await expect(page.locator("[data-scope]")).toContainText("700 ft² floor · 400 ft² with flakes");
  await field(page,"surfaceArea").first().fill("576");
  await field(page,"zoneName").first().fill("=TEST()");
  const data=await csv(page,"[data-scope-export]");
  expect(data).toContain("'=TEST()");
  expect(data).toContain('"876"');
  await page.locator(".calculator-root .sample-actions a").click();
  await expect(primary(page)).toHaveText("$4,650");
  await expect(field(page,"surfaceArea").first()).toHaveValue("400");
  const links=page.locator("[data-scope] a");
  await links.last().click();
  await expect(primary(page)).toContainText("55 lb");
  await page.goto("/epoxy-flooring-cost-calculator/?example=garage-basement");
  await links.first().click();
  await expect(primary(page)).toHaveText("9.36 gal");
});

test("river export after editing and restoring, invalid inputs clear results",async({page})=>{
  await page.goto("/river-table-epoxy-calculator/?example=segmented");
  await set(page,"segmentWidth1",5);
  await expect(primary(page)).not.toHaveText("5.14 gal");
  await page.locator(".calculator-root .sample-actions a").click();
  await expect(primary(page)).toHaveText("5.14 gal");
  expect(await csv(page,"[data-download-pour-plan]")).toContain("5.14 gal");
  await set(page,"length","");
  await expect(page.locator("[data-download-pour-plan]")).toBeHidden();
  await page.goto("/countertop-epoxy-calculator/?example=kitchen");
  await set(page,"cutoutWidth","");
  await set(page,"cutoutLength","");
  await expect(page.locator("[data-calculation-table]")).toContainText("23.25 ft²");
});

test("all local price pages compare a bid using litres, kilos or wet thickness", async({page})=>{
  const {markets}=await import("../../src/data/local-projects.mjs");
  for(const m of Object.values(markets)){
    const response=await page.goto("/"+m.price+"/?unit=imperial");
    await expect(field(page,"unit")).toHaveValue("metric");
    await expect(page.locator(".site-nav details").last().locator("a").first()).toHaveAttribute("href","/"+m.price+"/");
    expect(response.request().redirectedFrom()).toBeNull();
    const br=m.root==="pt-br";
    await expect(primary(page)).toHaveText(br?/84,90/:/28,00/);
    await expect(page.locator("[data-compare-product]")).toHaveText(br?/102,00/:/40,00/);
    await pill(page,"priceMethod","mass");
    await expect(page.locator("[data-stat-raw]")).toHaveText("12,32 kg");
    await expect(field(page,"spreadPrice")).toBeHidden();
    await set(page,"bidTotal","");
    await expect(page.locator("[data-compare-product]")).toBeHidden();
    await pill(page,"priceMethod","wet");
    await set(page,"wetRate","1");
    await expect(page.locator("[data-stat-raw]")).toHaveText("44 L");
    expect(await csv(page,"[data-scope-export]")).toContain('"44","L"');
    await set(page,"wetPrice","");
    await expect(page.locator("[data-scope-export]")).toBeHidden();
  }
});

test("navigation, search and keyboard",async({page})=>{
  await page.goto("/");
  const nav=page.locator("[data-nav-toggle]");
  if(await nav.isVisible()) {
    await nav.click();
    await expect(page.locator("[data-nav]")).toBeVisible();
    await nav.click();
  }
  await page.locator("[data-search-toggle]").click();
  const input=page.locator("input[type=search]");
  await input.fill("garage");
  await expect(page.locator("[data-search-results] a").first()).toBeVisible();
  await input.press("Escape");
  await expect(input).toBeHidden();
});

test("full local site renders without overflow, invalid default results or script errors",async({page})=>{
  test.setTimeout(240000);
  const issues=[];
  page.on("pageerror",error=>issues.push([page.url(),error.message]));
  for (const path of [...pages.map(p=>p.slug?"/"+p.slug+"/":"/"),"/embed/garage-floor-cost/","/missing-qa-page/"]) {
    const response=await page.goto(path,{waitUntil:"domcontentloaded"});
    expect(response.status()).toBe(path.includes("missing-qa")?404:200);
    const errors=await page.evaluate(async()=>{
      await document.fonts.ready;
      const result=[];
      if(document.documentElement.scrollWidth>window.innerWidth+1) result.push("page overflow");
      if(document.querySelector(".calculator-root") && (!document.querySelector("[data-result-primary]")?.textContent.trim().replace(/^--$|^–$/,""))) result.push("no result");
      const faq=document.querySelector(".faq");
      if(faq) {
        faq.querySelector("summary").click();
        if(!faq.open) result.push("FAQ");
      }
      return result;
    });
    if(errors.length) issues.push([path,errors]);
  }
  expect(issues).toEqual([]);
});

test("product sizes populate the comparison without inferring prices or batch limits",async({page})=>{
  await page.goto("/river-table-epoxy-calculator/?pourProduct=flowcast");
  await expect(page.locator("[data-pack-unit]")).toHaveValue("L");
  await expect(page.locator("[data-item=sizeA]")).toHaveValue("6");
  await expect(page.locator("[data-item=sizeB]")).toHaveValue("12");
  await expect(page.locator("[data-quote-export]")).toBeDisabled();
  await expect(field(page,"maxBatchLiters")).toHaveValue("");
  await field(page,"pourProduct").selectOption("fathom");
  await expect(page.locator("[data-pack-unit]")).toHaveValue("gal");
  await expect(page.locator("[data-item=sizeA]")).toHaveValue("1.5");
});


test("home keeps calculator groups aligned and case links reachable",async({page})=>{
  await page.goto("/");
  await page.evaluate(()=>document.fonts.ready);
  const mobile=page.viewportSize().width<800;
  for(const width of mobile?[320,390,768]:[801,1366,1440,1920]) {
    await page.setViewportSize({width,height:844});
    const layout=await page.evaluate(()=>{
      const title=document.querySelector("h1");
      const groups=[...document.querySelectorAll(".tool-shelf>div")];
      return {
        overflow:document.documentElement.scrollWidth>innerWidth,
        lines:Math.round(title.offsetHeight/parseFloat(getComputedStyle(title).lineHeight)),
        links:groups.map(group=>group.querySelectorAll("a").length),
        ends:new Set(groups.map(group=>Math.round(group.lastElementChild.getBoundingClientRect().bottom))).size
      };
    });
    expect(layout).toEqual({overflow:false,lines:2,links:[6,6,6,6],ends:mobile?2:1});
  }
  await expect(page.locator(".example-grid article")).toHaveCount(4);
  await page.getByRole("link",{name:"Cylinders",exact:true}).click();
  await expect(field(page,"shape")).toHaveValue("round");
  await page.goto("/");
  await page.getByRole("link",{name:"Jewelry",exact:true}).click();
  await expect(field(page,"moldMethod")).toHaveValue("capacity");
  await expect(field(page,"capacityMl")).toHaveValue("3");
});

test("guide directory covers every guide once and supports keyboard navigation",async({page})=>{
  await page.goto("/guides/");
  const hrefs=await page.locator("main a").evaluateAll(links=>links.map(link=>link.pathname).sort());
  expect(hrefs).toEqual(pages.filter(p=>p.pageType==="guide" && (!p.locale || p.locale==="en")).map(p=>"/"+p.slug+"/").sort());
  const { NON_EN_LOCALES, getLocalizedSlug } = await import("../../src/data/i18n/routes.mjs");
  for (const loc of NON_EN_LOCALES) {
    await page.goto("/"+getLocalizedSlug("guides", loc)+"/");
    const locHrefs=await page.locator(".guide-highlights a, .guide-topics a").evaluateAll(links=>links.map(link=>link.pathname).sort());
    expect(locHrefs).toEqual(pages.filter(p=>p.pageType==="guide" && p.locale===loc).map(p=>"/"+p.slug+"/").sort());
  }
  await page.goto("/guides/");
  await page.locator('.guide-highlights a[href="/epoxy-mixing-ratio-guide/"]').click();
  const contents=page.locator(".contents");
  const toggle=contents.locator("summary");
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(contents.locator("nav")).toBeHidden();
  await toggle.press("Enter");
  await contents.locator('a[href="#topic-2"]').click();
  await expect(page).toHaveURL(/#topic-2$/);
  await expect(contents.locator("nav")).toBeHidden();
  await expect(page.locator("#topic-2")).toBeInViewport();
});

test("tool disclosures and mobile totals stay connected to the current estimate",async({page})=>{
  await page.goto("/countertop-epoxy-calculator/");
  await expect(page.locator("[data-countertop]")).toHaveJSProperty("open",false);
  await page.locator(".sample-actions a").click();
  await expect(page.locator("[data-countertop]")).toHaveJSProperty("open",true);
  await expect(primary(page)).toHaveText("1.62 gal");
  await page.goto("/garage-floor-epoxy-calculator/");
  await expect(page.locator("#embed")).toHaveJSProperty("open",false);
  await set(page,"length",24);
  const bar=page.locator("[data-sticky-summary]");
  if(page.viewportSize().width<800){
    await expect(bar).toBeInViewport();
    await expect(bar.locator("strong").first()).toHaveText(await primary(page).textContent());
    await bar.locator("a").click();
    await expect(primary(page)).toBeInViewport();
    await expect(bar).not.toBeInViewport();
  }else{
    await expect(bar).toBeHidden();
    await expect(page.locator(".calculator-shell")).toHaveAttribute("data-explanation",/^(left|right|across)$/);
  }
  await page.goto("/garage-floor-epoxy-calculator/#embed");
  await expect(page.locator("[data-embed-code]")).toBeVisible();
});

test("header leaves separate touch targets and readable menus", async ({page}) => {
  const mobile = page.viewportSize().width < 801;
  const header = page.locator(".site-header");
  const menu = header.locator(".nav-toggle");
  const language = header.locator(".language-switcher summary");
  const search = header.locator(".site-search__toggle");
  for (const path of ["/", "/pt-br/consumo-resina-epoxi-por-m2/"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of mobile ? [320, 360, 375, 390, 430, 560, 768, 800] : [801, 1024, 1366]) {
      await page.setViewportSize({width, height:844});
      const layout = await header.evaluate(el => {
        const boxes = [...el.querySelectorAll(".brand,.nav-toggle,.language-switcher summary,.site-search__toggle")]
          .map(control => control.getBoundingClientRect()).filter(box => box.width).sort((a,b) => a.x-b.x);
        return {
          height:el.offsetHeight,
          fits:boxes.every(box => box.width >= 44 && box.height >= 44 && box.left >= 0 && box.right <= innerWidth),
          gap:Math.min(...boxes.slice(1).map((box,i) => box.left - boxes[i].right))
        };
      });
      expect(layout.height).toBe(mobile ? 52 : 66);
      expect(layout.fits).toBe(true);
      expect(layout.gap).toBeGreaterThanOrEqual(10);
    }
  }
  await page.setViewportSize({width:mobile ? 390 : 1366,height:844});
  await page.goto("/");
  await expect(header.locator(".brand")).toHaveCSS("color","rgb(255, 255, 255)");
  if (mobile) {
    await menu.tap();
    await language.tap();
    await expect(menu).toHaveAttribute("aria-expanded","false");
    await expect(header.locator(".language-menu")).toBeVisible();
    await search.tap();
    await expect(header.locator(".language-menu")).toBeHidden();
    await expect(header.locator("input[type=search]")).toBeFocused();
    await menu.tap();
    await expect(header.locator("input[type=search]")).toBeHidden();
    await expect(header.locator(".site-nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(header.locator(".site-nav")).toBeHidden();
  } else {
    const guides = header.locator(".site-nav>a");
    await guides.hover();
    await expect(guides).toHaveCSS("color","rgb(255, 255, 255)");
    await header.locator(".nav-more summary").first().click();
    const menu = header.locator(".nav-more[open] .nav-more__menu");
    await expect(menu).toHaveCSS("color","rgb(26, 39, 56)");
    await expect(menu).toHaveCSS("background-color","rgb(240, 243, 246)");
    const link = menu.locator("a:not([aria-current])").first();
    await link.hover();
    await expect(link).toHaveCSS("background-color","rgb(225, 231, 239)");
  }
});

test("navigation groups cover the tools and preserve shape presets", async ({page}) => {
  const mobile = page.viewportSize().width < 801;
  await page.goto("/");
  const nav = page.locator("[data-nav]");
  const groups = nav.locator(".nav-more");
  const toggle = page.locator("[data-nav-toggle]");
  if (mobile) await toggle.tap();
  await expect(nav.locator(".nav-more summary")).toHaveText(["Floors","Tables","Molds","Volume & mix","Costs & kits"]);
  const links = await groups.locator("a").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")));
  expect(links.filter(href => !href.includes("?")).sort()).toEqual(
    pages.filter(p => (p.calculatorType || p.embeddedCalculator) && (!p.locale || p.locale === "en")).map(p => "/"+p.slug+"/").sort()
  );
  expect(new Set(links).size).toBe(25);
  await expect(nav.locator('a[href="/guides/"]')).toBeVisible();
  for (const group of await groups.all()) {
    const control = group.locator("summary");
    if (mobile) await control.tap();
    else await control.press("Enter");
    await expect(nav.locator("details[open]")).toHaveCount(1);
    await expect(group.locator("a").first()).toBeVisible();
    await expect(group.locator("a").last()).toBeInViewport();
  }
  await page.keyboard.press("Escape");
  await expect(groups.last().locator("summary")).toBeFocused();
  await expect(nav.locator("details[open]")).toHaveCount(0);
  if (mobile) {
    await page.touchscreen.tap(100, 610);
    await expect(nav).toBeHidden();
    await toggle.tap();
  } else {
    await groups.first().locator("summary").press("Space");
    await page.keyboard.press("Tab");
    await expect(groups.first().locator("a").first()).toBeFocused();
    await page.locator("h1").click({position:{x:10,y:10}});
    await expect(nav.locator("details[open]")).toHaveCount(0);
  }
  await nav.locator("summary").filter({hasText:"Molds"}).click();
  await nav.getByRole("link",{name:"Cylinders"}).click();
  await expect(field(page,"shape")).toHaveValue("round");
});

test("localized navigation marks the current tool and zero English fallback destinations", async ({page}) => {
  test.setTimeout(120000);
  const { NON_EN_LOCALES, getLocalizedSlug } = await import("../../src/data/i18n/routes.mjs");
  const mobile = page.viewportSize().width < 801;
  const nav = page.locator("[data-nav]");
  const sampleKeys = ["epoxy-coverage-calculator", "epoxy-floor-coverage-calculator", "river-table-epoxy-calculator", "epoxy-mixing-ratio-guide"];
  for (const locale of NON_EN_LOCALES) {
    for (const key of sampleKeys) {
      const slug = getLocalizedSlug(key, locale);
      await page.goto("/"+slug+"/");
      await expect(page.locator(".contents summary").filter({hasText:"On this page"})).toHaveCount(0);
      for (const width of mobile ? [320,390,800] : [801,961,1121,1366]) {
        await page.setViewportSize({width,height:800});
        await page.evaluate(() => document.fonts.ready);
        if (mobile && !(await nav.isVisible())) await page.locator("[data-nav-toggle]").tap();
        await expect(nav.locator("a[aria-current]")).toHaveAttribute("href","/"+slug+"/");
        await expect(nav.locator("a[hreflang=en]")).toHaveCount(0);
        await expect(nav.locator("small")).toHaveCount(0);
        const ok = await page.locator(".site-header__inner").evaluate(header =>
          header.scrollWidth <= header.clientWidth + 1 && header.querySelector(".brand svg").clientWidth >= 23
        );
        expect(ok, locale+"/"+key+" at "+width).toBe(true);
      }
    }
  }
});

test("stock mode, presets and CSV work across published languages", async({page})=>{
  const tools=pages.filter(p=>p.slug==="epoxy-coverage-calculator" || p.canonicalKey==="epoxy-coverage-calculator");
  expect(tools).toHaveLength(6);
  for (const tool of tools) {
    await page.goto("/"+tool.slug+"/?coverageGoal=stock");
    await expect(field(page,"stockDensity")).toBeVisible();
    await set(page,"edgePct",0);
    await expect(primary(page)).toHaveText(/0[,.]826 m²/);
    await page.locator('[data-stock-amount="20"]').click();
    await expect(field(page,"stockDensity")).toBeHidden();
    await expect(primary(page)).toHaveText(/18[,.]182 m²/);
    await page.locator('[data-stock-mm="2"]').click();
    await expect(primary(page)).toHaveText(/9[,.]091 m²/);
    await pill(page,"stockMethod","mass");
    await expect(field(page,"stockDensity")).toBeVisible();
    await page.locator('[data-stock-amount="1"][data-stock-unit="kg"]').click();
    await expect(field(page,"stockDensity")).toBeHidden();
    await set(page,"coats",2);
    await expect(primary(page)).toHaveText(/1[,.]818 m²/);
    if(tool.locale==="de") expect(await csv(page,"[data-scope-export]")).toContain("1.81818");
    await set(page,"stockRate",0);
    await expect(page.locator("[data-scope]")).toBeHidden();
    await pill(page,"coverageGoal","area");
    await expect(page.locator("[data-material-plan]")).toBeVisible();
    await expect(page.locator("[data-scope]")).toBeHidden();
  }
});

test("localized floor worksheet totals use whole packs and clear incomplete prices",async({page})=>{
  for(const [slug,budget] of [["pt-br/calculadora-piso-epoxi",2510],["de/epoxidboden-rechner",1046],["fr/calculateur-sol-epoxy",1046],["es/calculadora-suelo-epoxi",1046],["it/calcolatore-pavimento-epossidico",1046]]) {
    const res=await page.goto("/"+slug+"/");
    expect(res.request().redirectedFrom()).toBeNull();
    await expect(primary(page)).toHaveText("4");
    await page.locator(".sample-actions a[href*=budget]").click();
    await expect(primary(page)).toHaveText(budget===2510?/2[.]510,00/:/1[.\s]?046,00/);
    expect(await csv(page,"[data-scope-export]")).toContain('"'+budget+'"');
    await set(page,"laborRate","");
    await expect(primary(page)).toHaveText("4");
    await set(page,"primerRate",0);
    await expect(primary(page)).toHaveText("2");
  }
});

test("volume presets, navigation and mixed pack savings stay local",async({page})=>{
  const {markets}=await import("../../src/data/local-projects.mjs");
  const {getLocalizedSlug}=await import("../../src/data/i18n/routes.mjs");
  for (const [localeCode, {coverage}] of Object.entries(markets)) {
    const volumeSlug = getLocalizedSlug("epoxy-calculator", localeCode);
    const response=await page.goto("/"+volumeSlug+"/?shape=round");
    expect(response.request().redirectedFrom()).toBeNull();
    await expect(field(page,"shape")).toHaveValue("round");
    await set(page,"count",6);
    await expect(primary(page)).toHaveText(/254,47 mL/);
    for(const shape of ["sphere","cube"]){
      await field(page,"shape").selectOption(shape);
      await expect(primary(page)).toHaveText(/\d.* (mL|L)/);
      await expect(page.locator(".form-error")).toBeHidden();
    }
    await field(page,"shape").selectOption("rectangle");
    for (const [name,value] of Object.entries({length:100,width:10,depth:6.2,count:1,wastePct:0}))await set(page,name,value);
    for (const [key,n] of Object.entries({sizeA:5,sizeB:2,priceA:50,priceB:23}))await page.locator("[data-item="+key+"]").fill(String(n));
    await expect(page.locator("[data-combined]")).toContainText("A × 1 + B × 1");
    expect(await csv(page,"[data-quote-export]")).toContain('"A + B","7","0.8","73","19"');
    const menu=page.locator(".nav-toggle");
    if(await menu.isVisible())await menu.click();
    const link=page.locator(`.site-nav a[href="/${coverage}/"]`);
    await link.locator("xpath=../../summary").click();
    await link.click();
    await expect(page).toHaveURL(new RegExp("/"+coverage+"/$"));
  }
});

test("an exact five-gallon floor stays five kits after unit changes and quick handoff",async({page})=>{
  await page.goto("/");
  await page.locator(".instant-settings summary").click();
  await set(page,"wastePct",0);
  await field(page,"unit").selectOption("metric");
  await page.locator("[data-full-volume-link]").click();
  await expect(field(page,"coverageRate")).toHaveValue("14.8644864");
  await page.locator(".product-options > summary").click();
  await pill(page,"kitUnit","gallons");
  await set(page,"kitSize",1);
  const kits=page.locator("[data-stat-kits]");
  await expect(kits).toHaveText(/^5(?:\.0)? kits/);
  await pill(page,"unit","imperial");
  await expect(field(page,"coverageRate")).toHaveValue("160");
  await pill(page,"kitUnit","liters");
  await expect(field(page,"kitSize")).toHaveValue("3.785411784");
  await expect(kits).toHaveText(/^5(?:\.0)? kits/);
  await pill(page,"unit","metric");
  await expect(kits).toHaveText(/^5(?:\.0)? kits/);
  await set(page,"wastePct",0.01);
  await expect(kits).toHaveText(/^6(?:\.0)? kits/);
});

test("changing a volume unit preserves the amount, price and coverage",async({page})=>{
  await page.goto("/epoxy-cost-calculator/");
  await expect(primary(page)).toHaveText("$307.80");
  await pill(page,"costUnit","liters");
  await expect(field(page,"quantity")).toHaveValue("11.356235352");
  await expect(primary(page)).toHaveText("$307.80");
  await page.goto("/epoxy-coverage-calculator/?coverageGoal=kits");
  const area=await primary(page).innerText();
  await pill(page,"availableKitUnit","liters");
  await expect(field(page,"availableKitSize")).toHaveValue("3.785411784");
  await expect(primary(page)).toHaveText(area);
  await page.goto("/epoxy-mixing-ratio-guide/");
  await field(page,"mixUnit").selectOption("L");
  await expect(primary(page)).toHaveText("0.2 L + 0.1 L");
  await field(page,"mixUnit").selectOption("g");
  await expect(field(page,"quantity")).toHaveValue("");
  await expect(primary(page)).toHaveText("--");
});

test("a volume-only lift limit is reflected in the result and exported schedule",async({page})=>{
  await page.goto("/deep-pour-epoxy-calculator/?unit=metric");
  for (const [key,value] of Object.entries({length:100,width:10,depth:10,maxDepth:"",maxLayerLiters:3,maxBatchLiters:2})) await set(page,key,value);
  await expect(page.locator("[data-stat-layers]")).toContainText("4 lifts · 7 mixing batches");
  const output=await csv(page,"[data-download-pour-plan]");
  expect(output).toContain("4 lifts · 7 mixing batches");
  expect(output).toContain('"4","1.0 cm","1.0 L","1"');
});
