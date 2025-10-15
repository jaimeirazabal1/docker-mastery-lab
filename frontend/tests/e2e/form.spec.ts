import { test, expect } from '@playwright/test';

test.describe('Formulario de creación de usuario', () => {
  test('envía y refresca la lista', async ({ page }) => {
    // Mock con estado en memoria para que el GET refleje el POST
    const db: any[] = [];
    await page.route('**/api/users', async (route, request) => {
      if (request.method() === 'GET') {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(db),
        });
      }
      if (request.method() === 'POST') {
        const body = request.postDataJSON();
        const created = { id: db.length + 1, ...body };
        db.push(created);
        return route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify(created),
        });
      }
      return route.fallback();
    });

    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Usuarios' })).toBeVisible();
    await expect(page.locator('#users')).toContainText('Sin usuarios');

    await page.getByPlaceholder('Nombre').fill('Ada Lovelace');
    await page.getByPlaceholder('Email').fill('ada@example.com');
    await page.getByRole('button', { name: 'Crear' }).click();

    await expect(page.locator('#users')).toContainText('Ada Lovelace');
    await expect(page.locator('#users')).toContainText('ada@example.com');
  });
});


