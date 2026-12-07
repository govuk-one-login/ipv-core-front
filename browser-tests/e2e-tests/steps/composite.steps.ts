import { createBdd } from "playwright-bdd";
import fixtures from "../fixtures";
import {
  enqueueVc,
  enqueueVcWithScenario,
} from "../clients/dcmaw-async-client";
import config from "../config";
import { performPageAction } from "../helpers/page-action-helper";
import { selectResidenceLocation } from "./ipv-page-steps/live-in-uk.steps";
import { selectPhotoIdAvailability } from "./ipv-page-steps/page-ipv-identity-document-start.steps";
import { selectDevice } from "./ipv-page-steps/pyi-triage-select-device.steps";
import { selectSmartphone } from "./ipv-page-steps/pyi-triage-select-smartphone.steps";
import { configureAisIntervention } from "../clients/ais-management-client";

const { Given, When } = createBdd(fixtures);

When(
  "the user completes the app check successfully",
  async ({ page, pageUtils, scenarioContext }) => {
    const userId = scenarioContext.userId;
    if (!userId) {
      throw new Error("Missing userId");
    }

    const oauthState = await enqueueVc(
      userId,
      "kennethD",
      "ukChippedPassport",
      "success",
    );
    scenarioContext.oauthState = oauthState;

    await page.goto(`${config.coreFrontUrl}/app/callback?state=${oauthState}`);
    await pageUtils.expectPage("check-mobile-app-result");
    await pageUtils.waitForContinueButtonToBeEnabledThenContinue(15);
    await performPageAction({ page: "page-dcmaw-success" }, { pageUtils });
  },
);

Given(
  "the user completes an initial P2 identity journey with expired Alice Parker details",
  async ({ pageUtils, criStubUtils, scenarioContext }) => {
    await selectResidenceLocation(pageUtils, true);
    await selectPhotoIdAvailability(pageUtils, true);
    await selectDevice(pageUtils, "computer-or-tablet");
    await selectSmartphone(pageUtils, "iphone");

    const userId = scenarioContext.userId;
    if (!userId) {
      throw new Error("Missing userId");
    }
    scenarioContext.oauthState = await enqueueVcWithScenario(
      userId,
      "alice-parker-valid",
      "successful",
    );

    await pageUtils.waitForContinueButtonToBeEnabledThenContinue(15);

    await criStubUtils.submitDetailsToCriStub(
      "alice-parker-valid",
      "driving-licence",
    );
    // On page-dcmaw-success
    await pageUtils.getContinueButton().click();

    await criStubUtils.submitDetailsToCriStub("alice-parker-valid", "address");

    await criStubUtils.submitDetailsToCriStub(
      "alice-parker-expired-fraud",
      "fraud",
    );
  },
);

// This is needed because setting up an AIS response that will be used at the start of the journey requires a user Id
// but needs to happen before the journey is actually started.
Given(
  "the user starts a new journey with an immediate AIS API response of {string}",
  async ({ orchStubUtils, scenarioContext }, intervention: string) => {
    await orchStubUtils.configureOrchStubPage();

    const userId = scenarioContext.userId;
    if (!userId) {
      throw new Error("Missing userId");
    }

    await configureAisIntervention(userId, intervention);

    await orchStubUtils.selectFullJourney();
  },
);
