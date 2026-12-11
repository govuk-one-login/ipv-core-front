/**
 * pyi-another-way page interactions.
 *
 * This is a simple continue page (no radios) used when the user needs to
 * find another way to prove their identity.
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { performPageAction } from "../../helpers/page-action-helper";

const { Given } = createBdd(fixtures);

Given(
  "the user continues from the KBV failure page",
  async ({ pageUtils }): Promise<void> => {
    await performPageAction(
      {
        page: "pyi-another-way",
      },
      { pageUtils },
    );
  },
);
