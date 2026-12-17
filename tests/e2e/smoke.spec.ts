import { test, expect } from "@playwright/test";

test("la home carga y muestra contenido", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");

  await expect(page.locator("main")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Pociones",
  );
  await expect(
    page.getByRole("link", { name: "Ver el catálogo" }).first(),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
