/**
 * page-ipv-pending page assertions.
 *
 * Maps to Selenium: ProveYourIdentityGovUkPage.validatePendingPage()
 * Asserts that the pending F2F page is displayed.
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { expect } from "@playwright/test";

const { Then } = createBdd(fixtures);

const HEADER = "#header";
const EXPECTED_HEADING = "You have not finished proving your identity";

Then(
  "the pending face to face page should be displayed",
  async ({ pageUtils, page }): Promise<void> => {
    // Selenium: Assert.assertEquals("You have not finished proving your identity", getText(HEADER))
    await pageUtils.expectPage("page-ipv-pending");
    await expect(page.locator(HEADER)).toContainText(EXPECTED_HEADING);
  },
);
