import { test as base } from "@playwright/test";
import { GaragePage } from "../helpers/POM/GaragePage";

export const test = base.extend({
  userGaragePage: async ({ browser, baseURL, httpCredentials  }, use) => {
    const context = await browser.newContext({
      storageState: "playwright/.auth/user.json",
      baseURL,
      httpCredentials,
    });
    const page = await context.newPage();

    const garagePage = new GaragePage(page);
    await page.goto('/panel/garage');

    await use(garagePage);

    await context.close();
  },
});

export { expect } from "@playwright/test";