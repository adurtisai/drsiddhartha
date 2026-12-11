import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { procedures, procedurePath } from "../src/data/procedures";
import { specialties } from "../src/data/services";
import { resources } from "../src/data/resources";
const basePages = [
  "/",
  "/about",
  "/department",
  "/services",
  "/patient-resources",
  "/faq",
  "/contact",
  "/appointment",
  "/privacy-policy",
  "/medical-disclaimer",
  "/terms",
];
const allPages = [
  ...basePages,
  ...specialties.map((s) => `/services/${s.slug}`),
  ...procedures.map(procedurePath),
  ...resources.map((r) => `/patient-resources/${r.slug}`),
];
test("every page responds with unique title, canonical, one heading and working internal links", async ({
  page,
  request,
}) => {
  test.setTimeout(240_000);
  const titles = new Set<string>(),
    links = new Set<string>();
  for (const route of allPages) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(titles.has(title), `Duplicate title ${title}`).toBe(false);
    titles.add(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://drsiddhartha.vercel.app${route === "/" ? "" : route}`,
    );
    expect(
      await page.locator('meta[name="description"]').getAttribute("content"),
    ).toBeTruthy();
    const imageFailures = await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs
          .filter(
            (i): i is HTMLImageElement =>
              i instanceof HTMLImageElement &&
              i.complete &&
              i.naturalWidth === 0,
          )
          .map((i) => i.src),
      );
    expect(imageFailures, route).toEqual([]);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")!)))
      links.add(href.split("#")[0].split("?")[0]);
  }
  for (const href of links) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  expect(allPages.length).toBe(94);
});
test("search aliases, filtering, empty state and educational distinction", async ({
  page,
}) => {
  await page.goto("/services");
  await page
    .getByRole("textbox", { name: "Find a procedure", exact: true })
    .fill("finger cut off");
  await expect(page.locator(".procedure-card")).toHaveCount(1);
  await expect(page.locator(".procedure-card")).toContainText(
    "Finger replantation",
  );
  await page
    .getByRole("textbox", { name: "Find a procedure", exact: true })
    .fill("tummy tuck");
  await expect(page.locator(".procedure-card").first()).toContainText(
    "Abdominoplasty",
  );
  await page
    .getByRole("textbox", { name: "Find a procedure", exact: true })
    .fill("");
  await page
    .getByLabel("Specialty", { exact: true })
    .selectOption("burn-reconstruction");
  await expect(page.locator(".procedure-card")).toHaveCount(4);
  await page.getByLabel("Type of care").selectOption("aesthetic");
  await expect(
    page.getByRole("heading", { name: "No matching procedures" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.locator(".procedure-card")).toHaveCount(62);
  await expect(
    page.getByRole("heading", { name: "Additional reconstructive education" }),
  ).toBeVisible();
  await page.goto(
    "/services/pediatric-plastic-surgery/craniosynostosis-surgery",
  );
  await expect(page.locator(".article-sidebar")).not.toContainText(
    "Book Consultation",
  );
  await expect(page.locator("main")).toContainText(
    "not been confirmed as a service",
  );
});
test("desktop mega menu and accessible search dialog keyboard flow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.locator(".mega summary").click();
  await expect(page.locator(".mega-panel")).toBeVisible();
  await expect(page.locator(".mega-grid a")).toHaveCount(9);
  await page
    .locator(".mega-grid")
    .getByRole("link", { name: "Diabetic Foot Care" })
    .click();
  await expect(page).toHaveURL(/diabetic-foot$/);
  await page
    .getByRole("button", { name: "Search procedures", exact: true })
    .click();
  await expect(page.locator("dialog")).toBeVisible();
  await expect(page.getByLabel("Procedure or specialty")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: "Search procedures", exact: true }),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "Search procedures", exact: true })
    .click();
  await page.getByLabel("Procedure or specialty").fill("burn scars");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/q=burn/);
  await expect(page.locator(".procedure-card")).toHaveCount(1);
});
test("mobile menu, expandable services and FAQ keyboard interaction", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page.locator(".mobile-nav summary").click();
  await page
    .locator(".mobile-nav")
    .getByRole("link", { name: "Breast Surgery", exact: true })
    .click();
  await expect(page).toHaveURL(/breast-surgery$/);
  await expect(page.locator(".mobile-nav")).toHaveCount(0);
  await page.goto("/faq");
  const faq = page.locator("main details").first();
  await faq.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(faq).toHaveAttribute("open", "");
  await expect(faq.locator("p")).toBeVisible();
});
test("consultation uses real contact links and prepares email without claiming a booking", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/appointment");
  await expect(page.locator('main a[href="tel:+919949715570"]')).toBeVisible();
  await expect(
    page.locator('main a[href="mailto:siddharth.rmc@gmail.com"]'),
  ).toBeVisible();
  await page.getByRole("button", { name: "Copy contact details" }).click();
  await expect(page.getByRole("status").first()).toContainText("copied");
  await page.getByRole("button", { name: "Open email application" }).click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await page.getByLabel("Your name").fill("Website test");
  await page
    .getByLabel("Area of care")
    .selectOption({ label: "Hand & Microvascular Surgery" });
  await page.getByRole("button", { name: "Open email application" }).click();
  await expect(page.getByRole("status").last()).toContainText(
    "No appointment has been booked",
  );
});
for (const viewport of [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
]) {
  test(`responsive layout ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const path of [
      "/",
      "/about",
      "/department",
      "/services",
      "/services/hand-microvascular-surgery/finger-replantation",
      "/appointment",
    ]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      ).toBe(true);
      if (path === "/") {
        const img = page.getByAltText(
          "Dr. Siddhartha Talabhaktula, plastic and reconstructive surgeon",
        );
        await expect(img).toBeVisible();
        await expect
          .poll(() => img.evaluate((i) => (i as HTMLImageElement).naturalWidth))
          .toBeGreaterThan(0);
      }
    }
    expect(errors).toEqual([]);
  });
}
test("WCAG accessibility on primary routes and representative procedures", async ({
  page,
}) => {
  test.setTimeout(180_000);
  for (const route of [
    ...basePages,
    "/services/diabetic-foot",
    "/services/hand-microvascular-surgery/finger-replantation",
    "/services/pediatric-plastic-surgery/craniosynostosis-surgery",
    `/patient-resources/${resources[0].slug}`,
  ]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations, route).toEqual([]);
  }
});
test("mobile menu accessibility and search dialog semantics", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  let results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole("button", { name: "Close menu", exact: true }).click();
  await page
    .getByRole("button", { name: "Search procedures", exact: true })
    .click();
  results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
test("metadata endpoints, custom 404, emergency notice and reduced motion", async ({
  page,
  request,
}) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  expect(
    (await request.get("/opengraph-image")).headers()["content-type"],
  ).toContain("image/png");
  expect((await request.get("/icon.svg")).status()).toBe(200);
  const response = await page.goto("/not-a-real-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "404", exact: true }),
  ).toBeVisible();
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  await page.goto("/services/hand-microvascular-surgery/finger-replantation");
  await expect(page.locator(".medical-note.urgent")).toContainText(
    "immediate emergency",
  );
});
test("capture review screenshots", async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [name, path] of [
    ["home", "/"],
    ["about", "/about"],
    ["department", "/department"],
    ["services", "/services"],
    ["procedure", "/services/hand-microvascular-surgery/finger-replantation"],
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.locator("img").evaluateAll(async (imgs) => {
      await Promise.all(
        imgs.map((i) => {
          const img = i as HTMLImageElement;
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    await page.screenshot({
      path: `docs/screenshots/${name}-desktop.png`,
      fullPage: true,
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: "docs/screenshots/home-mobile.png",
    fullPage: true,
  });
});

