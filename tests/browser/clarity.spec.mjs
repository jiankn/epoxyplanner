import { test, expect } from "@playwright/test";

// Serve the built site under its canonical origin entirely from the local test
// server. Never request real ads, third-party analytics or production content.
const origin = "https://epoxyplanner.com";
const tag = "https://www.clarity.ms/tag/1024xb5dipx";
test.beforeEach(async ({ page, request }) => {
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) {
      // The local preview adds a script-src 'self' policy absent on production.
      const response = await request.get(url.pathname + url.search);
      return route.fulfill({ status: response.status(), contentType: response.headers()["content-type"], body: await response.body() });
    }
    if (url.href === tag) {
      return route.fulfill({ contentType: "application/javascript", body: `
        window.calls = Array.from(window.clarity.q, args => [...args]);
        window.clarity = (...args) => window.calls.push(args);
      ` });
    }
    return route.abort();
  });
});

test("unknown location requires opt-in and leaves Google and layout alone", async ({page}) => {
  await page.goto(origin + "/");
  const banner = page.locator(".replay-choice--inline");
  const installed = page.locator('script[src="' + tag + '"]');
  const ad = page.locator('script[src*="adsbygoogle.js"]');
  const mainTop = () => page.locator("main").evaluate(el => el.getBoundingClientRect().top + scrollY);
  await expect(ad).toHaveCount(1);
  await expect(installed).toHaveCount(0);
  await expect(banner).toBeVisible();
  await expect(banner).not.toBeInViewport();
  await expect(page.locator("#privacy-choices")).toBeHidden();
  await page.evaluate(() => document.fonts.ready);
  await banner.scrollIntoViewIfNeeded();
  const top = await mainTop();
  await banner.locator('[data-replay="denied"]').click();
  expect(await mainTop()).toBe(top);
  await expect(installed).toHaveCount(0);
  await page.reload();
  await expect(banner).toBeHidden();
  await expect(installed).toHaveCount(0);
  await page.locator("[data-cookie-open]").click();
  await page.locator('#privacy-choices [data-replay="granted"]').click();
  await expect(installed).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => window.calls)).toEqual([
    ["consentv2", { ad_Storage: "denied", analytics_Storage: "granted" }]
  ]);
  await page.keyboard.press("Escape");
  await page.locator('.calculator-root [name="length"]').fill("27");
  await page.locator('.calculator-root [name="unit"]').selectOption("metric");
  await page.locator("[data-result-primary]").scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.calls.slice(1).map(c => c[1]).sort()))
    .toEqual(["calculator_edited", "result_visible", "unit_changed"]);
  await page.evaluate(() => {
    document.cookie = "_clck=test; Path=/; Domain=epoxyplanner.com; Secure";
    document.cookie = "_clsk=test; Path=/; Secure";
    document.cookie = "unrelated=keep; Path=/; Secure";
    sessionStorage.setItem("_cltk", "test");
  });
  await page.locator("[data-cookie-open]").click();
  await page.locator('#privacy-choices [data-replay="denied"]').click();
  expect(await page.evaluate(() => [document.cookie, sessionStorage.getItem("_cltk")]))
    .toEqual(["unrelated=keep", null]);
  expect(await page.evaluate(() => window.calls.slice(-2))).toEqual([
    ["consentv2", { ad_Storage: "denied", analytics_Storage: "denied" }], ["stop"]
  ]);
  expect(await page.evaluate(() => [window.googlefc.callbackQueue.length, !!window.gtag])).toEqual([1,false]);
  await expect(ad).toHaveCount(1);
  await page.locator('#privacy-choices [data-replay="granted"]').click();
  await expect(installed).toHaveCount(1);
  expect(await page.evaluate(() => window.calls.slice(-2))).toEqual([
    ["start"], ["consentv2", { ad_Storage: "denied", analytics_Storage: "granted" }]
  ]);
  await page.locator('#privacy-choices [data-replay="denied"]').click();
  await page.reload();
  await expect(installed).toHaveCount(0);
});

test("limited regions start without cookies and can opt in or decline", async ({page}) => {
  await page.route(origin + "/replay-policy", route => route.fulfill({json:{limited:true}}));
  await page.goto(origin + "/");
  await expect.poll(() => page.evaluate(() => window.calls)).toEqual([
    ["consentv2", {ad_Storage:"denied", analytics_Storage:"denied"}]
  ]);
  expect(await page.evaluate(() => localStorage.getItem("epoxy.replay.v1"))).toBeNull();
  const footer = page.locator(".replay-choice--inline");
  await expect(footer).not.toBeInViewport();
  await expect(footer.locator("[data-limited-notice]")).toBeVisible();
  await footer.locator('[data-replay="granted"]').click();
  expect(await page.evaluate(() => window.calls.at(-1))).toEqual([
    "consentv2", {ad_Storage:"denied", analytics_Storage:"granted"}
  ]);
  await expect(page.locator('script[src="' + tag + '"]')).toHaveCount(1);
  await footer.locator('[data-replay="denied"]').click();
  expect(await page.evaluate(() => window.calls.at(-1))).toEqual(["stop"]);
  await page.reload();
  await expect(page.locator('script[src="' + tag + '"]')).toHaveCount(0);
  await expect(page.locator('script[src*="adsbygoogle.js"]')).toHaveCount(1);
});

test("GPC overrides a prior grant without touching Google", async ({page}) => {
  await page.addInitScript(() => {
    localStorage.setItem("epoxy.replay.v1", "granted");
    Object.defineProperty(navigator, "globalPrivacyControl", {value:true});
  });
  await page.goto(origin + "/");
  await expect(page.locator('script[src="' + tag + '"]')).toHaveCount(0);
  await expect(page.locator('script[src*="adsbygoogle.js"]')).toHaveCount(1);
  await expect(page.locator(".replay-choice--inline")).toBeHidden();
});

test("saved choices work across languages and skip URLs carrying project data", async ({page}) => {
  await page.goto(origin + "/es/");
  await page.locator('.replay-choice--inline [data-replay="granted"]').click();
  for (const path of ["/epoxy-calculator/#quick=length=25", "/?length=15", "/#check=5,6"]) {
    await page.goto(origin + path);
    await expect(page.locator('script[src="' + tag + '"]')).toHaveCount(0);
  }
  await page.goto(origin + "/privacy/");
  await expect(page.locator('script[src="' + tag + '"]')).toHaveCount(1);
  await expect(page.locator('script[src*="adsbygoogle.js"]')).toHaveCount(0);
  await expect(page.locator("main")).toContainText("Microsoft Clarity");
  await page.goto(origin + "/river-table-epoxy-calculator/");
  const download = page.waitForEvent("download");
  await page.locator("[data-download-pour-plan]").click();
  await download;
  expect(await page.evaluate(() => window.calls.filter(([method]) => method === "event")))
    .toEqual([["event", "csv_export"]]);
});
