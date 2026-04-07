import { test, expect } from '@playwright/test';
import { CandidatePage } from '../../pages/modules/CandidatePage';
import candidateData from '../../test-data/static/candidate-data.json';

test.describe('Candidate Submission', () => {
  let candidatePage: CandidatePage;

  test.beforeEach(async ({ page }) => {
    candidatePage = new CandidatePage(page);
    await candidatePage.navigateToCandidateForm();
  });

  test('Submit valid candidate @smoke', async () => {
    await candidatePage.fillCandidateName(candidateData.valid.name);
    await candidatePage.fillCandidateEmail(candidateData.valid.email);
    await candidatePage.fillCandidatePhone(candidateData.valid.phone);
    await candidatePage.uploadResume(candidateData.valid.resumePath);
    await candidatePage.submitCandidateForm();
    await expect(candidatePage.isSuccessMessageVisible()).toBeTruthy();
    expect(await candidatePage.getSuccessMessage()).toContain('Candidate submitted successfully');
  });

  test('Submit candidate with missing required fields @regression', async () => {
    await candidatePage.fillCandidateEmail(candidateData.invalid.missingFields.email);
    await candidatePage.submitCandidateForm();
    await expect(candidatePage.isErrorMessageVisible()).toBeTruthy();
    expect(await candidatePage.getErrorMessage()).toContain('Name is required');
  });

  test('Submit candidate with invalid email @regression', async () => {
    await candidatePage.fillCandidateName(candidateData.invalid.invalidEmail.name);
    await candidatePage.fillCandidateEmail(candidateData.invalid.invalidEmail.email);
    await candidatePage.fillCandidatePhone(candidateData.invalid.invalidEmail.phone);
    await candidatePage.submitCandidateForm();
    await expect(candidatePage.isErrorMessageVisible()).toBeTruthy();
    expect(await candidatePage.getErrorMessage()).toContain('Invalid email format');
  });

  test('Submit duplicate candidate @regression', async () => {
    await candidatePage.fillCandidateName(candidateData.duplicate.name);
    await candidatePage.fillCandidateEmail(candidateData.duplicate.email);
    await candidatePage.fillCandidatePhone(candidateData.duplicate.phone);
    await candidatePage.uploadResume(candidateData.duplicate.resumePath);
    await candidatePage.submitCandidateForm();
    await expect(candidatePage.isErrorMessageVisible()).toBeTruthy();
    expect(await candidatePage.getErrorMessage()).toContain('Candidate already exists');
  });

  test('Submit candidate with maximum length fields @regression', async () => {
    await candidatePage.fillCandidateName(candidateData.edge.maxLength.name);
    await candidatePage.fillCandidateEmail(candidateData.edge.maxLength.email);
    await candidatePage.fillCandidatePhone(candidateData.edge.maxLength.phone);
    await candidatePage.uploadResume(candidateData.edge.maxLength.resumePath);
    await candidatePage.submitCandidateForm();
    await expect(candidatePage.isSuccessMessageVisible()).toBeTruthy();
  });
});