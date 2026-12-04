import { test as setup, expect } from "@playwright/test";
import { Registration } from "../helpers/POM/modal.js";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  await page.goto("/");
  const registration = new Registration(page);
  await registration.signIn.click();
  await registration.nameFieldSignIn.fill("vp3@gmail.com");
  await registration.PasswordFieldSignIn.fill("Qwerty123");
  await registration.loginButton.click();
  await page.waitForURL("https://qauto.forstudy.space/panel/garage");
  await expect(page.locator(".modal-content")).toBeVisible();

  await page.context().storageState({ path: authFile });
});
