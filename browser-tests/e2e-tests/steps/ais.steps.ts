import { createBdd } from "playwright-bdd";
import fixtures from "../fixtures";
import { configureAisIntervention } from "../clients/ais-management-client";

const { Given } = createBdd(fixtures);

/** Requires a user ID to be set. */
Given(
  "the AIS API will return an {string} result",
  async ({ scenarioContext }, intervention: string): Promise<void> => {
    const userId = scenarioContext.userId;
    if (!userId) {
      throw new Error(
        "scenarioContext.userId is not set — set the userId before configuring AIS",
      );
    }
    await configureAisIntervention(userId, intervention);
  },
);
