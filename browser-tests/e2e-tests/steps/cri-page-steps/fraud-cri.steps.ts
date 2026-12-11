/**
 * Staging fraud CRI page interaction.
 *
 * Maps to Selenium: CheckingYourDetailsPage.clickContinue()
 * The fraud check in staging just requires clicking the continue button on the
 * "checking your details" page. The button ID is #continue (not #submitButton).
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";

const { When } = createBdd(fixtures);

const CONTINUE_BUTTON = "#continue";

When(
  "the user completes the fraud CRI check",
  async ({ page }): Promise<void> => {
    // Selenium: CheckingYourDetailsPage overrides clickContinue to use #continue
    await page.locator(CONTINUE_BUTTON).click();
  },
);
