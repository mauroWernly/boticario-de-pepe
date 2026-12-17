import { test, expect } from "@playwright/test";

test.describe("home — El Boticario de Pepe", () => {
  test("muestra masthead, hero y los capítulos I a V", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto("/");

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "El Boticario de Pepe — Inicio" }).first(),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Pociones",
    );
    await expect(
      page.getByRole("link", { name: "Ver el catálogo" }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Conocer la botica" }),
    ).toBeVisible();

    for (const id of [
      "la-botica",
      "el-catalogo",
      "el-gabinete",
      "el-inventario",
      "el-club",
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
      await expect(page.locator(`#${id} h2`).first()).toBeVisible();
    }

    await expect(page.locator("footer.colophon")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Capítulo II muestra una poción mediana, una chica y una grande", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator("#el-catalogo");
    await expect(section.locator(".product-plate")).toHaveCount(3);
    await expect(
      section.getByRole("heading", { name: "Dragon's Breath" }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", { name: "Phoenix Ashes" }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", { name: "Love Potion" }),
    ).toBeVisible();
    await expect(section.getByText("Poción mediana")).toBeVisible();
    await expect(section.getByText("Poción pequeña")).toBeVisible();
    await expect(section.getByText("Poción grande")).toBeVisible();
    await expect(section.locator(".product-plate").first()).toHaveClass(/tall/);
  });

  test("Capítulo IV — El inventario filtra por tamaño y kits", async ({
    page,
  }) => {
    await page.goto("/");
    const section = page.locator("#el-inventario");
    await expect(section.locator("h2")).toContainText("estante");

    const tabs = section.locator(".filter-btn");
    await expect(tabs).toHaveCount(5);
    const cards = section.locator(".product-plate");
    const count = section.locator(".filter-count");

    await expect(cards).toHaveCount(9);
    await expect(count).toContainText("9 piezas");

    const cases: Array<[string, number]> = [
      ["Chicas", 1],
      ["Medianas", 4],
      ["Grandes", 2],
      ["Kits", 2],
      ["Todas", 9],
    ];
    for (const [label, expected] of cases) {
      const tab = tabs.filter({ hasText: label });
      await tab.click();
      await expect(tab).toHaveAttribute("aria-pressed", "true");
      await expect(cards).toHaveCount(expected);
      await expect(count).toContainText(
        `${expected} ${expected === 1 ? "pieza" : "piezas"}`,
      );
    }

    await tabs.filter({ hasText: "Chicas" }).click();
    await expect(section.getByRole("heading", { name: "Phoenix Ashes" })).toBeVisible();
    await tabs.filter({ hasText: "Kits" }).click();
    await expect(
      section.getByRole("heading", { name: "Elixir Bathblood" }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", { name: "Set of Many" }),
    ).toBeVisible();
  });

  test("las partículas del hero están detrás del contenido y no interceptan clics", async ({
    page,
  }) => {
    await page.goto("/");
    const dust = page.locator(".hero-dust");
    await expect(dust).toHaveCount(1);
    expect(await dust.getAttribute("aria-hidden")).toBe("true");
    await expect(dust).toHaveCSS("pointer-events", "none");
    // El wrapper de partículas va antes que el contenido en el DOM.
    const heroFirstChild = await page
      .locator("section.hero")
      .evaluate((el) => el.firstElementChild?.className ?? "");
    expect(heroFirstChild).toContain("hero-dust");
  });

  test("a 390px no hay scroll horizontal", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("el foco del CTA principal es visible con teclado", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("link", { name: "Ver el catálogo" }).first();
    await cta.focus();
    const outline = await cta.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        width: style.outlineWidth,
        style: style.outlineStyle,
        color: style.outlineColor,
      };
    });
    expect(outline.style).toBe("solid");
    expect(outline.width).toBe("1px");
  });
});

test.describe("home con prefers-reduced-motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no monta el canvas de partículas y los reveals quedan visibles", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("section.hero canvas")).toHaveCount(0);
    await expect(page.locator(".hero-dust")).toHaveCount(0);

    const reveal = page.locator(".reveal").first();
    await expect(reveal).toBeVisible();
    await expect(reveal).toHaveCSS("opacity", "1");

    const plate = page.locator(".reveal-plate").first();
    await expect(plate).toHaveCSS("clip-path", "none");

    const rulePath = page.locator(".rule path").first();
    await expect(rulePath).toHaveCSS("stroke-dashoffset", /^0(px)?$/);
  });
});
