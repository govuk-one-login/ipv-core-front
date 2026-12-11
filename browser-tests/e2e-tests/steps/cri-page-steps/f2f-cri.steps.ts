/**
 * Staging Face-to-Face (F2F) CRI page interactions.
 *
 * Maps to Selenium: FacetofacePage.enterfacetofacedetails(userName)
 *
 * Flow:
 *   1. Landing page ("How to prove your identity at a Post Office") → click continue
 *   2. Select passport as photo ID type → continue
 *   3. Enter passport expiry date → continue
 *   4. Enter postcode → continue (find branch)
 *   5. Select first branch → continue
 *   6. Choose "By email only" for customer letter → continue
 *   7. "Check your answers" page → continue (confirm)
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { Page } from "@playwright/test";
import {
  loadStagingTestUser,
  StagingTestUser,
} from "../../data/staging-test-users";

const { When } = createBdd(fixtures);

export const submitF2fDetails = async (
  page: Page,
  user: StagingTestUser,
): Promise<void> => {
  // Step 1: Landing page — "How to prove your identity at a Post Office"
  // Selenium: waitForElementVisible(FACE_TO_FACE_HDR), assert text, click landingPageContinue
  await page.locator("#landingPageTitle").waitFor({ state: "visible" });
  await page.locator("#landingPageContinue").click();

  // Step 2: Select passport as photo ID type
  // Selenium: clickElement(PASSPORT_INPUT_BY_VALUE) — input[value='ukPassport']
  await page.locator("input[value='ukPassport']").check();
  await page.locator("#continue").click();

  // Step 3: Enter passport expiry date — "When does your passport expire?"
  await page.locator("#ukPassportExpiryDate-day").fill(user.expDay);
  await page.locator("#ukPassportExpiryDate-month").fill(user.expMonth);
  await page.locator("#ukPassportExpiryDate-year").fill(user.expYear);
  await page.locator("#continue").click();

  // Step 4: Enter postcode to find a Post Office branch
  await page.locator("#postcode").fill(user.postcode);
  await page.locator("#continue").click();

  // Step 5: Select the first available branch
  // Selenium: clickElement(SELECT_BRANCH) — #branches
  await page.locator("#branches").click();
  await page.locator("#continue").click();

  // Step 6: Choose notification preference — "Your Post Office customer letter"
  // Selenium: clickElement(BY_EMAIL_ONLY) — #postOfficeCustomerLetterChoice
  await page.locator("#postOfficeCustomerLetterChoice").click();
  await page.locator("#continue").click();

  // Step 7: "Check your answers" page — confirm
  // Selenium: assert "Check your answers", click continue
  await page.locator("#continue").click();
};

When(
  "the user {string} submits their details on the F2F CRI",
  async ({ page }, userName: string): Promise<void> => {
    const user = loadStagingTestUser(userName);
    await submitF2fDetails(page, user);
  },
);
