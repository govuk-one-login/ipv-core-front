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

export const submitAddressDetails = async (
  page: Page,
  user: StagingTestUser,
  successfully: boolean,
): Promise<void> => {
  // Step 1: Find your address — enter postcode and search
  // Selenium: FindYourAddressPage — waitForElementVisible(ADDRESS_HDR), populateField(POSTCODE_FIELD), click FIND_ADDRESS_BUTTON
  await page.locator("#header").waitFor({ state: "visible" });
  await page.locator("#addressSearch").fill(user.postcode);
  await page.locator("#addressSearch").press("Tab");
  await page.locator("#continue").click();

  // Step 2: Choose your address — select from dropdown
  // Selenium: ChooseYourAddressPage.selectUserAddress — select by value from #addressResults
  const addressValue = successfully ? user.address : user.incorrectAddress;
  await page.locator("#addressResults").selectOption(addressValue);
  await page.locator("#continue").click();

  // Step 3: Check and confirm your address — enter year moved in and confirm
  // Selenium: CheckAndConfirmYourAddressPage — populateField(#addressYearFrom), clickContinue, click confirm button
  await page.locator("#addressYearFrom").fill(user.yearMovedIn);
  await page.locator("#addressYearFrom").press("Tab");

  // Click the first continue/submit — Selenium calls clickContinue() which uses ByAll(submitButton, govuk-button)
  await page
    .locator("#submitButton")
    .or(page.locator('button[type="submit"]'))
    .first()
    .click();

  // Click the confirm button — Selenium: button[data-id='next']
  await page.locator('button[data-id="next"]').click();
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
