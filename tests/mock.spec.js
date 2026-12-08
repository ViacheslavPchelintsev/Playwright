import { test, expect } from '@playwright/test';
import { Registration } from '../helpers/POM/modal.js';

test('Mock profile data', async ({ page }) => {
  const mockedData = {
    status: 'ok',
    data: {
      userId: 12345,
      photoFilename: 'default-user.png',
      name: 'Galvatron',
      lastName: 'Megatron',
    },
  };

  await page.route('**/api/users/profile', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockedData),
    });
  });

  await page.goto("/");
  const registration = new Registration(page);
  await registration.signIn.click();
  await registration.nameFieldSignIn.fill("vp5@gmail.com");
  await registration.PasswordFieldSignIn.fill("Qwerty123");
  await registration.loginButton.click();
  await page.waitForURL("https://qauto.forstudy.space/panel/garage");
  await expect(page.locator(".modal-content")).toBeVisible();
  await page.locator('[routerlink="profile"]').click();

  const profileNameLocator = page.locator('.profile_name');
  await expect(profileNameLocator).toHaveText('Galvatron Megatron');
});