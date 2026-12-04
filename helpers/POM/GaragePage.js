export class GaragePage {
  constructor(page) {
    this.page = page;
  }
  get addCarButton() {
    return this.page.locator(".panel-page .btn-primary");
  }
  get submitAddCarButton() {
    return this.page.locator(".modal-footer .btn-primary");
  }
}
