/**
 * Staging address CRI page interactions.
 *
 * Maps to Selenium:
 *   FindYourAddressPage.searchForUserAddress(userName)
 *   ChooseYourAddressPage.selectUserAddress(userName, addressCriSuccess)
 *   CheckAndConfirmYourAddressPage.checkAndConfirmUserAddress(userName)
 *
 * Flow: enter postcode → find address → select from dropdown → enter year moved in → confirm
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
const POSTCODE_FIELD = "#addressSearch";
const FIND_ADDRESS_BUTTON = "#continue";
const ADDRESS_DROPDOWN = "#addressResults";
const CHOOSE_ADDRESS_BUTTON = "#continue";
const YEAR_MOVED_IN_FIELD = "#addressYearFrom";
const CONTINUE_BUTTON = "#continue";
const CONFIRM_BUTTON = 'button[data-id="next"]';

export const submitAddressDetails = async (
  page: Page,
  user: StagingTestUser,
): Promise<void> => {
  // Step 1: Find your address — enter postcode and search
  await page.locator(HEADER).waitFor({ state: "visible" });
  await page.locator(POSTCODE_FIELD).fill(user.postcode);
  await page.locator(POSTCODE_FIELD).press("Tab");
  await page.locator(FIND_ADDRESS_BUTTON).click();

  // Step 2: Choose your address — select from dropdown
  await page.locator(ADDRESS_DROPDOWN).selectOption(user.address);
  await page.locator(CHOOSE_ADDRESS_BUTTON).click();

  // Step 3: Check and confirm your address — enter year moved in and confirm
  await page.locator(YEAR_MOVED_IN_FIELD).fill(user.yearMovedIn);
  await page.locator(YEAR_MOVED_IN_FIELD).press("Tab");

  // Click the first continue/submit — Selenium calls clickContinue() which uses ByAll(submitButton, govuk-button)
  await page.locator(CONTINUE_BUTTON).click();

  // Click the confirm button — Selenium: button[data-id='next']
  await page.locator(CONFIRM_BUTTON).click();
};

When(
  "the user {string} adds their address details on the address CRI",
  async ({ page }, userName: string): Promise<void> => {
    const user = loadStagingTestUser(userName);
    await submitAddressDetails(page, user);
  },
);
