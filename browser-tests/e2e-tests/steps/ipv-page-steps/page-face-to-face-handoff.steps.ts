/**
 * page-face-to-face-handoff page assertions.
 *
 * Maps to Selenium: FacetofacePage.validatePostofficePage()
 * Asserts the "Finish proving your identity at a Post Office" heading is visible.
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { expect } from "@playwright/test";

const { Then } = createBdd(fixtures);

const HEADER = "#header";
const EXPECTED_HEADING = "Finish proving your identity at a Post Office";

Then(
  "the user should see the face to face handoff page",
  async ({ pageUtils, page }): Promise<void> => {
    await pageUtils.expectPage("page-face-to-face-handoff");
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator(HEADER)).toContainText(EXPECTED_HEADING);
  },
);
