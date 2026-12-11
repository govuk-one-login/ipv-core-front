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

export const submitCicDetails = async (
  page: Page,
  user: StagingTestUser,
): Promise<void> => {
  // Wait for CIC header to confirm page loaded
  // Selenium: waitForElementVisible(CIC_HDR — #header)
  await page.locator("#header").waitFor({ state: "visible" });

  // Step 1: Enter name fields
  // Selenium: populateField(SURNAME_FIELD, surname), populateField(FIRST_NAME_FIELD, firstName)
  await page.locator("#surname").fill(user.surname);
  await page.locator("#surname").press("Tab");
  await page.locator("#firstName").fill(user.firstName);
  await page.locator("#firstName").press("Tab");

  // Click continue — Selenium: CONTINUE_BUTTON_CIC = button.govuk-button.govuk-!-margin-top-0
  await page
    .locator("button.govuk-button.govuk-\\!-margin-top-0")
    .click();

  // Step 2: Enter date of birth
  await page.locator("#dateOfBirth-day").fill(user.dobDay);
  await page.locator("#dateOfBirth-month").fill(user.dobMonth);
  await page.locator("#dateOfBirth-year").fill(user.dobYear);

  // Click continue
  await page
    .locator("button.govuk-button.govuk-\\!-margin-top-0")
    .click();

  // Step 3: "Confirm your details" — click confirm
  // Selenium: assert "Confirm your details", click CONTINUE_BUTTON_CIC_CNF (button.govuk-button.govuk-!-margin-top-6)
  await page
    .locator("button.govuk-button.govuk-\\!-margin-top-6")
    .click();
};

When(
  "the user {string} adds their name and date of birth on the CIC CRI",
  async ({ page }, userName: string): Promise<void> => {
    const user = loadStagingTestUser(userName);
    await submitCicDetails(page, user);
  },
);
