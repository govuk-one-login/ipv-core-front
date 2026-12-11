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
  await page.locator("#passportNumber").waitFor({ state: "visible" });

  await populateField(page, "#passportNumber", user.passportNumber);
  await populateField(page, "#surname", user.surname);
  await populateField(page, "#firstName", user.firstName);
  await populateField(page, "#dateOfBirth-day", user.dobDay);
  await populateField(page, "#dateOfBirth-month", user.dobMonth);
  await populateField(page, "#dateOfBirth-year", user.dobYear);
  await populateField(page, "#expiryDate-day", user.expDay);
  await populateField(page, "#expiryDate-month", user.expMonth);
  await populateField(page, "#expiryDate-year", user.expYear);

  // Selenium: BrowserUtils.waitForNewPageToLoadAfterClick(CONTINUE_BUTTON)
  await page.locator('button[name="submitButton"]').click();
};

When(
  "the user {string} adds their passport details on the passport CRI page",
  async ({ page }, userName: string): Promise<void> => {
    const user = loadStagingTestUser(userName);
    await submitPassportDetails(page, user);
  },
);
