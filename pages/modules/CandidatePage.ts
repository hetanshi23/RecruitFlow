import { Page, Locator } from '@playwright/test';

export class CandidatePage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly resumeUpload: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('#candidate-name');
    this.emailInput = page.locator('#candidate-email');
    this.phoneInput = page.locator('#candidate-phone');
    this.resumeUpload = page.locator('#candidate-resume');
    this.submitButton = page.locator('#submit-candidate');
    this.successMessage = page.locator('.success-message');
    this.errorMessage = page.locator('.error-message');
  }

  async navigateToCandidateForm() {
    await this.page.goto('/candidate/submit');
  }

  async fillCandidateName(name: string) {
    await this.nameInput.fill(name);
  }

  async fillCandidateEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async fillCandidatePhone(phone: string) {
    await this.phoneInput.fill(phone);
  }

  async uploadResume(filePath: string) {
    await this.resumeUpload.setInputFiles(filePath);
  }

  async submitCandidateForm() {
    await this.submitButton.click();
  }

  async getSuccessMessage() {
    return await this.successMessage.textContent();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isSuccessMessageVisible() {
    return await this.successMessage.isVisible();
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }
}