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
const CONTINUE_BUTTON = "#submitButton";
const CONFIRM_BUTTON = 'button[data-id="next"]';

export const submitAddressDetails = async (
  page: Page,
  user: StagingTestUser,
  successfully: boolean,
): Promise<void> => {
  // Step 1: Find your address — enter postcode and search
  // Selenium: FindYourAddressPage — waitForElementVisible(ADDRESS_HDR), populateField(POSTCODE_FIELD), click FIND_ADDRESS_BUTTON
  await page.locator(HEADER).waitFor({ state: "visible" });
  await page.locator(POSTCODE_FIELD).fill(user.postcode);
  await page.locator(POSTCODE_FIELD).press("Tab");
  await page.locator(FIND_ADDRESS_BUTTON).click();

  // Step 2: Choose your address — select from dropdown
  // Selenium: ChooseYourAddressPage.selectUserAddress — select by value from #addressResults
  const addressValue = successfully ? user.address : user.incorrectAddress;
  await page.locator(ADDRESS_DROPDOWN).selectOption(addressValue);
  await page.locator(CHOOSE_ADDRESS_BUTTON).click();

  // Step 3: Check and confirm your address — enter year moved in and confirm
  // Selenium: CheckAndConfirmYourAddressPage — populateField(#addressYearFrom), clickContinue, click confirm button
  await page.locator(YEAR_MOVED_IN_FIELD).fill(user.yearMovedIn);
  await page.locator(YEAR_MOVED_IN_FIELD).press("Tab");

  // Click the first continue/submit — Selenium calls clickContinue() which uses ByAll(submitButton, govuk-button)
  await page
    .locator(CONTINUE_BUTTON)
    .or(page.locator('button[type="submit"]'))
    .first()
    .click();

  // Click the confirm button — Selenium: button[data-id='next']
  await page.locator(CONFIRM_BUTTON).click();
};

When(
  "the user {string} {string} adds their address details on the address CRI",
  async (
    { page },
    userName: string,
    successType: string,
  ): Promise<void> => {
    const user = loadStagingTestUser(userName);
    const successfully = successType === "Successfully";
    await submitAddressDetails(page, user, successfully);
  },
);
