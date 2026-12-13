import { test, expect } from "@playwright/test";

test("diagram zoom preserves the page, input, scroll and keyboard focus", async ({page, context}) => {
  await page.route("**/*", route => new URL(route.request().url()).hostname === "localhost" ? route.continue() : route.abort());
  await page.goto("/table-top-epoxy-calculator/");
  const field = page.locator('input[name="wastePct"]').first();
  await field.fill("13");
  await field.blur();
  await page.evaluate(async () => { await document.fonts.ready; });
  const link = page.locator(".visual-guide a");
  await link.scrollIntoViewIfNeeded();
  await link.locator("img").evaluate(img => img.decode());
  await link.evaluate(a => a.scrollIntoView({block:"center"}));
  const url = page.url();
  // Capture at activation, after layout and Playwright's automatic scrolling.
  await link.evaluate(a => a.addEventListener("pointerdown", () => { window.diagramStartY = scrollY; }, {once:true}));
  const dialog = page.locator("dialog.diagram-viewer");
  const stage = dialog.locator(".diagram-stage");
  const percent = dialog.getByRole("button",{name:"Reset zoom"});
  await link.click();
  const scroll = await page.evaluate(() => window.diagramStartY);
  await expect(dialog).toBeVisible();
  expect(context.pages()).toHaveLength(1);
  await expect(percent).toHaveText("100%");
  await dialog.getByRole("button",{name:"Zoom in"}).click();
  await expect(percent).toHaveText("150%");
  await page.keyboard.press("=");
  await expect(percent).toHaveText("200%");
  await percent.click();
  await expect(percent).toHaveText("100%");
  await stage.evaluate(el => Promise.all(el.parentNode.getAnimations().map(a=>a.finished)));
  const box = await stage.boundingBox();
  const x = box.x + box.width/2, y = box.y + box.height/2;
  if (page.viewportSize().width < 800) {
    const cdp = await context.newCDPSession(page);
    const pinch = (type, gap) => cdp.send("Input.dispatchTouchEvent", {type, touchPoints:gap ? [{x:x-gap,y,id:1},{x:x+gap,y,id:2}] : []});
    await pinch("touchStart",40);
    await pinch("touchMove",80);
    await pinch("touchEnd",0);
    await expect(percent).toHaveText("200%");
    await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
    await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:x+60,y}]});
    await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
  } else {
    await stage.dblclick();
    await expect(percent).toHaveText("200%");
    await page.mouse.move(x,y);
    await page.mouse.wheel(0,-800);
    await expect(percent).toHaveText("300%");
    await page.mouse.down();
    await page.mouse.move(x+60,y);
    await page.mouse.up();
  }
  await expect.poll(() => stage.locator("img").evaluate(img => new DOMMatrix(getComputedStyle(img).transform).m41)).toBeGreaterThan(40);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(link).toBeFocused();
  expect(page.url()).toBe(url);
  expect(await page.evaluate(() => scrollY)).toBe(scroll);
  await expect(field).toHaveValue("13");
  await page.keyboard.press("Enter");
  await expect(percent).toHaveText("100%");
  if (page.viewportSize().width > 800) await page.mouse.click(5,5);
  else await dialog.getByRole("button",{name:"Close"}).tap();
  await expect(dialog).toHaveCount(0);
});
