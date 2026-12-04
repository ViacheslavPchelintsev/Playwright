import { test, expect } from "../fixtures/garage.fixture.js";

const randomNumber = Math.floor(Math.random() * 1000);

test.describe("Garage tests", () => {
  test("Add car to garage", async ({ userGaragePage }) => {
    await expect(userGaragePage.addCarButton).toBeVisible();

    await userGaragePage.addCarButton.click();

    const dropdownCarBrand = userGaragePage.page.locator("select#addCarBrand");
    const countCarBrand = await dropdownCarBrand.locator("option").count();
    const randomIndexCarBrand = Math.floor(Math.random() * countCarBrand);
    await dropdownCarBrand.selectOption({ index: randomIndexCarBrand });

    const dropdownCarModel = userGaragePage.page.locator("select#addCarModel");
    const countCarModel = await dropdownCarModel.locator("option").count();
    const randomIndexCarModel = Math.floor(Math.random() * countCarModel);
    await dropdownCarModel.selectOption({ index: randomIndexCarModel });

    await userGaragePage.page.locator("#addCarMileage").fill(`${randomNumber}`);

    await userGaragePage.submitAddCarButton.click();
  });
});
