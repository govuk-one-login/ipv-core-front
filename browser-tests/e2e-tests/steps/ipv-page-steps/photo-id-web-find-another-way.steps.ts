import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { performPageAction } from "../../helpers/page-action-helper";

const { Given, Then } = createBdd(fixtures);

Then(
  "the KBV failure page for same session mitigation should be displayed",
  async ({ pageUtils }): Promise<void> => {
    // Selenium: asserts heading "Sorry, we cannot confirm your identity this way"
    // In core-front, after KBV failure with V03 CI the user lands on photo-id-web-find-another-way
    await pageUtils.expectPage("photo-id-web-find-another-way");
  },
);

Given(
  "the user re-attempts identity proving with the app",
  async ({ pageUtils }): Promise<void> => {
    await performPageAction(
      {
        page: "photo-id-web-find-another-way",
        selectRadio: "appTriage",
      },
      { pageUtils },
    );
  },
);

Given(
  "the user chooses to prove their identity at the Post Office and continues",
  async ({ pageUtils }): Promise<void> => {
    // Selenium: PyiCriEscape.selectPostOffice() then clickContinue("pyi-cri-escape")
    // In core-front the page is "photo-id-web-find-another-way" with radio value "f2f"
    await performPageAction(
      {
        page: "photo-id-web-find-another-way",
        selectRadio: "f2f",
      },
      { pageUtils },
    );
  },
);
