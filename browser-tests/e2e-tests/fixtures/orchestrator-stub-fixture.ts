import config from "../config";
import { expect, Page } from "@playwright/test";
import { ScenarioContext } from "./index";

export interface OrchestratorStubUtils {
  configureOrchStubPage: () => Promise<void>;
  selectFullJourney: () => Promise<void>;
  startJourney: () => Promise<void>;
  expectVot: (expectedVot: string) => Promise<void>;
}

export const orchestratorStubUtils = (
  page: Page,
  scenarioContext: ScenarioContext,
  testName: string,
): OrchestratorStubUtils => {
  const USER_ID_INPUT = "#userIdText";
  const JOURNEY_ID_INPUT = "#signInJourneyIdText";
  const ENV_SELECTOR = "#targetEnvironment";
  const FULL_JOURNEY_BUTTON = "#full-journey-button";

  const generateJourneyId = (): string =>
    `${testName.replaceAll(" ", "_")}-${Math.random().toString(36).slice(2, 7)}`;

  const configureOrchStubPage = async (): Promise<void> => {
    await page.goto(config.orchestratorStubUrl);

    let userId = scenarioContext.userId;
    if (userId) {
      await page.locator(USER_ID_INPUT).fill(userId);
    } else {
      userId = await page.locator(USER_ID_INPUT).inputValue();
      scenarioContext.userId = userId;
    }
    expect(userId).toBeTruthy();

    const journeyId = generateJourneyId();
    await page.locator(JOURNEY_ID_INPUT).fill(journeyId);

    console.info(`--- Set journey ID: ${journeyId} ---`);
    console.info(`--- Set user ID: ${userId} ---`);
  };

  const selectFullJourney = async (): Promise<void> => {
    await page.locator(ENV_SELECTOR).selectOption(config.orchStubTargetEnv);
    await page.locator(FULL_JOURNEY_BUTTON).click();
  };

  const startJourney = async (): Promise<void> => {
    await configureOrchStubPage();
    await selectFullJourney();
  };

  const expectVot = async (expectedVot: string): Promise<void> => {
    await page
      .locator("summary")
      .filter({ hasText: "Raw User Info Object" })
      .click();

    const rawUserInfo = await page
      .locator(".govuk-details__text")
      .first()
      .innerText();
    const userInfo = JSON.parse(rawUserInfo) as { vot?: string };
    expect(userInfo.vot).toBe(expectedVot);
  };

  return {
    configureOrchStubPage,
    selectFullJourney,
    startJourney,
    expectVot,
  };
};
