/**
 * Staging passport CRI page interactions.
 *
 * Maps to Selenium: EnterPassportDetailsPage.enterPassportCriDetail(userName)
 * Fills the real passport CRI form fields and submits.
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { Page } from "@playwright/test";
import {
  loadStagingTestUser,
  StagingTestUser,
} from "../../data/staging-test-users";

const { When } = createBdd(fixtures);

const PASSPORT_NUMBER_FIELD = "#passportNumber";
const SURNAME_FIELD = "#surname";
const FIRST_NAME_FIELD = "#firstName";
const DOB_DAY_FIELD = "#dateOfBirth-day";
const DOB_MONTH_FIELD = "#dateOfBirth-month";
const DOB_YEAR_FIELD = "#dateOfBirth-year";
const EXPIRY_DAY_FIELD = "#expiryDate-day";
const EXPIRY_MONTH_FIELD = "#expiryDate-month";
const EXPIRY_YEAR_FIELD = "#expiryDate-year";
const CONTINUE_BUTTON = 'button[name="submitButton"]';

/** Populate a field matching Selenium's populateField: click, clear, fill, Tab */
const populateField = async (
  page: Page,
  selector: string,
  value: string,
): Promise<void> => {
  const field = page.locator(selector);
  await field.fill(value);
  await field.press("Tab");
};

export const submitPassportDetails = async (
  page: Page,
  user: StagingTestUser,
): Promise<void> => {
  // Wait for the passport number field to be visible — indicates CRI page loaded
  await page.locator(PASSPORT_NUMBER_FIELD).waitFor({ state: "visible" });

  await populateField(page, PASSPORT_NUMBER_FIELD, user.passportNumber);
  await populateField(page, SURNAME_FIELD, user.surname);
  await populateField(page, FIRST_NAME_FIELD, user.firstName);
  await populateField(page, DOB_DAY_FIELD, user.dobDay);
  await populateField(page, DOB_MONTH_FIELD, user.dobMonth);
  await populateField(page, DOB_YEAR_FIELD, user.dobYear);
  await populateField(page, EXPIRY_DAY_FIELD, user.expDay);
  await populateField(page, EXPIRY_MONTH_FIELD, user.expMonth);
  await populateField(page, EXPIRY_YEAR_FIELD, user.expYear);

  // Selenium: BrowserUtils.waitForNewPageToLoadAfterClick(CONTINUE_BUTTON)
  await page.locator(CONTINUE_BUTTON).click();
};

When(
  "the user {string} adds their passport details on the passport CRI page",
  async ({ page }, userName: string): Promise<void> => {
    const user = loadStagingTestUser(userName);
    await submitPassportDetails(page, user);
  },
);
