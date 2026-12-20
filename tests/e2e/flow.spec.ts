import { test, expect } from "@playwright/test";

test("flujo catálogo → ficha → carrito → checkout de demostración", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/catalogo");
  await expect(
    page.getByRole("heading", { level: 1, name: /Piezas del gabinete/i }),
  ).toBeVisible();

  // Filtro local
  const cards = page.locator("article.product-plate");
  await expect(cards).toHaveCount(17);
  await expect(
    page.getByRole("heading", { name: "Elixir of Life" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Unfiltered Poison" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Love Potion No. 034", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Vampire Blood" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Basilisk Venom" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Pickled Eyeballs" }),
  ).toBeVisible();
  // Divine Beast Blood existe en tamaño grande y chica, con el mismo nombre.
  await expect(
    page.getByRole("heading", { name: "Divine Beast Blood", exact: true }),
  ).toHaveCount(2);
  await page.getByRole("button", { name: "Sets" }).click();
  await expect(cards).toHaveCount(2);
  await page.getByRole("button", { name: "Individuales" }).click();
  await expect(cards).toHaveCount(15);
  await page.getByRole("button", { name: "Todas" }).click();
  await expect(cards).toHaveCount(17);

  // Ficha de producto
  await page
    .getByRole("link", { name: "Dragon's Breath" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/catalogo\/dragons-breath$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Dragon's Breath" }),
  ).toBeVisible();
  await expect(page.getByText("$20.000").first()).toBeVisible();

  // Agregar al carrito abre la hoja lateral
  await page
    .getByRole("button", { name: "Agregar Dragon's Breath al carrito" })
    .click();
  const sheet = page.locator('[data-slot="sheet-content"]');
  await expect(sheet).toBeVisible();
  await expect(sheet.getByText("Dragon's Breath")).toBeVisible();

  // Persistencia del carrito entre recargas
  await page.reload();
  await expect(page.locator(".cart-count").first()).toHaveText("1");

  // Ir al checkout desde la hoja del carrito
  await page.getByRole("button", { name: /Abrir el carrito/ }).first().click();
  await page.getByRole("link", { name: "Iniciar el pedido" }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByText(/Demostración/).first()).toBeVisible();

  // Validación: sin datos no confirma
  await page
    .getByRole("button", { name: "Confirmar pedido de demostración" })
    .click();
  await expect(page.getByText(/Faltan datos para confirmar/)).toBeVisible();

  await page.getByLabel("Nombre y apellido").fill("Pepe Prueba");
  await page.getByLabel("Correo electrónico").fill("pepe@example.com");
  await page
    .getByLabel("Dirección de entrega")
    .fill("Calle Falsa 123, Villa Ejemplo");
  await page.getByLabel("Teléfono").fill("11 5555 4444");
  await page
    .getByRole("button", { name: "Confirmar pedido de demostración" })
    .click();

  await expect(
    page.getByRole("heading", { name: /Quedó anotado en esta sesión/i }),
  ).toBeVisible();
  await expect(page.getByText(/no se cobró nada/i)).toBeVisible();
  // El carrito quedó vacío tras la confirmación
  await expect(page.locator(".cart-count")).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("las tres pociones medianas nuevas tienen su ficha a $15.000", async ({
  page,
}) => {
  const cases: Array<[string, string]> = [
    ["love-potion-no-034", "Love Potion No. 034"],
    ["elixir-of-life", "Elixir of Life"],
    ["unfiltered-poison", "Unfiltered Poison"],
  ];
  for (const [slug, name] of cases) {
    await page.goto(`/catalogo/${slug}`);
    await expect(
      page.getByRole("heading", { level: 1, name }),
    ).toBeVisible();
    await expect(page.getByText("$15.000").first()).toBeVisible();
    await expect(
      page.locator(".spec-row").filter({ hasText: "Tamaño" }),
    ).toContainText("mediana");
    await expect(page.getByText(/PENDIENTE|pendiente/i).first()).toBeVisible();
  }
});

test("las cuatro pociones pequeñas nuevas tienen su ficha a $10.000", async ({
  page,
}) => {
  const cases: Array<[string, string]> = [
    ["vampire-blood", "Vampire Blood"],
    ["divine-beast-blood-pequena", "Divine Beast Blood"],
    ["basilisk-venom", "Basilisk Venom"],
    ["pickled-eyeballs", "Pickled Eyeballs"],
  ];
  for (const [slug, name] of cases) {
    await page.goto(`/catalogo/${slug}`);
    await expect(
      page.getByRole("heading", { level: 1, name }),
    ).toBeVisible();
    await expect(page.getByText("$10.000").first()).toBeVisible();
    await expect(
      page.locator(".spec-row").filter({ hasText: "Tamaño" }),
    ).toContainText("pequeña");
    await expect(page.getByText(/PENDIENTE|pendiente/i).first()).toBeVisible();
  }

  // La Divine Beast Blood grande sigue existiendo, separada de la chica.
  await page.goto("/catalogo/divine-beast-blood");
  await expect(
    page.getByRole("heading", { level: 1, name: "Divine Beast Blood" }),
  ).toBeVisible();
  await expect(page.getByText("$20.000").first()).toBeVisible();
  await expect(
    page.locator(".spec-row").filter({ hasText: "Tamaño" }),
  ).toContainText("grande");
});

test("la ficha inexistente muestra la página de no encontrado", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  const response = await page.goto("/catalogo/no-existe");
  // Con cacheComponents + streaming, Next puede responder 200 y agregar noindex
  // en lugar de 404 (ver comentario en catalogo/[slug]/page.tsx).
  expect([200, 404]).toContain(response?.status());
  await expect(
    page.getByRole("heading", { name: /no está en el/i }),
  ).toBeVisible();
  if (response?.status() === 200) {
    await expect(
      page.locator('meta[name="robots"]'),
    ).toHaveAttribute("content", /noindex/);
  }
  expect(errors).toEqual([]);
});
