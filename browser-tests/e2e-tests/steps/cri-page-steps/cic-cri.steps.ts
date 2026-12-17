/**
 * Staging Claimed Identity (CIC) CRI page interactions.
 *
 * Maps to Selenium: CICStubPage.enterCICDetailsStg(userName)
 *
 * Flow:
 *   1. Enter surname and first name → continue
 *   2. Enter date of birth → continue
 *   3. "Confirm your details" page → continue (confirm)
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { Page } from "@playwright/test";
import {
  loadStagingTestUser,
  StagingTestUser,
} from "../../data/staging-test-users";

const { When } = createBdd(fixtures);

const HEADER = "#header";
const SURNAME_FIELD = "#surname";
const FIRST_NAME_FIELD = "#firstName";
const DOB_DAY_FIELD = "#dateOfBirth-day";
const DOB_MONTH_FIELD = "#dateOfBirth-month";
const DOB_YEAR_FIELD = "#dateOfBirth-year";
const CONTINUE_BUTTON = "button.govuk-button.govuk-\\!-margin-top-0";
const CONFIRM_BUTTON = "button.govuk-button.govuk-\\!-margin-top-6";

export const submitCicDetails = async (
  page: Page,
  user: StagingTestUser,
): Promise<void> => {
  // Wait for CIC header to confirm page loaded
  // Selenium: waitForElementVisible(CIC_HDR — #header)
  await page.locator(HEADER).waitFor({ state: "visible" });

  // Step 1: Enter name fields
  // Selenium: populateField(SURNAME_FIELD, surname), populateField(FIRST_NAME_FIELD, firstName)
  await page.locator(SURNAME_FIELD).fill(user.surname);
  await page.locator(SURNAME_FIELD).press("Tab");
  await page.locator(FIRST_NAME_FIELD).fill(user.firstName);
  await page.locator(FIRST_NAME_FIELD).press("Tab");

  // Click continue — Selenium: CONTINUE_BUTTON_CIC = button.govuk-button.govuk-!-margin-top-0
  await page.locator(CONTINUE_BUTTON).click();

  // Step 2: Enter date of birth
  await page.locator(DOB_DAY_FIELD).fill(user.dobDay);
  await page.locator(DOB_MONTH_FIELD).fill(user.dobMonth);
  await page.locator(DOB_YEAR_FIELD).fill(user.dobYear);

  // Click continue
  await page.locator(CONTINUE_BUTTON).click();

  // Step 3: "Confirm your details" — click confirm
  // Selenium: assert "Confirm your details", click CONTINUE_BUTTON_CIC_CNF (button.govuk-button.govuk-!-margin-top-6)
  await page.locator(CONFIRM_BUTTON).click();
};

When(
  "the user {string} adds their name and date of birth on the CIC CRI",
  async ({ page }, userName: string): Promise<void> => {
    const user = loadStagingTestUser(userName);
    await submitCicDetails(page, user);
  },
);
