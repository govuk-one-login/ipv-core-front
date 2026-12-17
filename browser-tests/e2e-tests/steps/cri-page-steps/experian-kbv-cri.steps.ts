/**
 * Staging Experian KBV CRI page interactions.
 *
 * Maps to Selenium: KbvQuestionPage.answerKbvQuestion(shouldAnswerSuccessfully, userDataFileName)
 *
 * The real Experian KBV CRI presents questions from a pool. Each question has:
 *   - A fieldset with id "{questionId}-fieldset"
 *   - Radio/checkbox labels with for="{questionId}-{answerId}-label"
 *
 * The JSON test data maps question IDs to comma-separated correct answer label IDs.
 * To answer incorrectly, we select the first option that is NOT in the correct answers list.
 */

import { createBdd } from "playwright-bdd";
import fixtures from "../../fixtures";
import { Page } from "@playwright/test";
import { loadStagingTestUser } from "../../data/staging-test-users";

const { When } = createBdd(fixtures);

const QUESTION_FIELDSET = ".govuk-fieldset";
const CONTINUE_BUTTON = "#continue";
const FIELDSET_SUFFIX = "-fieldset";

/** Build a label selector scoped to answers for a specific question ID */
const answerLabelsSelector = (questionId: string): string =>
  `label[for*="${questionId}"]`;

/** Build a selector for the "None of the above" fallback label */
const noneOfAboveSelector = (questionId: string): string =>
  `label#${questionId}-NONEOFTHEABOVEDOESNOTAPPLY-label`;

/**
 * Answer a single KBV question on the Experian KBV CRI page.
 *
 * Mirrors Selenium KbvQuestionPage.answerKbvQuestion:
 *   1. Read the question ID from the fieldset element's id attribute
 *   2. Look up the correct answer(s) from the test data
 *   3. If answering successfully: click the first correct answer label
 *      If answering unsuccessfully: click the first incorrect answer label
 *   4. Click continue
 */
const answerKbvQuestion = async (
  page: Page,
  shouldAnswerSuccessfully: boolean,
  kbvAnswers: Record<string, string>,
): Promise<void> => {
  // Wait for the question fieldset to appear
  const fieldset = page.locator(QUESTION_FIELDSET).first();
  await fieldset.waitFor({ state: "visible", timeout: 10000 });

  // Extract question ID from the fieldset's id attribute (e.g. "Q00002-fieldset" → "Q00002")
  const fieldsetId = await fieldset.getAttribute("id");
  if (!fieldsetId) {
    throw new Error("KBV question fieldset has no id attribute");
  }
  const questionId = fieldsetId.split(FIELDSET_SUFFIX)[0];

  // Get correct answer IDs from the test data
  const correctAnswerIds = (kbvAnswers[questionId] ?? "")
    .split(/\s*,\s*/)
    .filter(Boolean);

  // Get all answer labels for this question
  const labels = page.locator(answerLabelsSelector(questionId));
  const labelCount = await labels.count();

  if (labelCount === 0) {
    throw new Error(`No answer options found for KBV question ${questionId}`);
  }

  if (shouldAnswerSuccessfully) {
    // Find and click the first correct answer
    let answered = false;
    for (let i = 0; i < labelCount; i++) {
      const label = labels.nth(i);
      const labelId = await label.getAttribute("id");
      if (labelId && correctAnswerIds.includes(labelId)) {
        await label.click();
        answered = true;
        break;
      }
    }

    if (!answered) {
      // Fall back to "None of the above" if present — mirrors Selenium logic
      const noneOfAbove = page.locator(noneOfAboveSelector(questionId));
      if ((await noneOfAbove.count()) > 0) {
        await noneOfAbove.click();
      } else {
        throw new Error(
          `No correct answer found for KBV question ${questionId}`,
        );
      }
    }
  } else {
    // Find and click the first incorrect answer
    let answered = false;
    for (let i = 0; i < labelCount; i++) {
      const label = labels.nth(i);
      const labelId = await label.getAttribute("id");
      if (labelId && !correctAnswerIds.includes(labelId)) {
        await label.click();
        answered = true;
        break;
      }
    }

    if (!answered) {
      throw new Error(
        `No incorrect answer available for KBV question ${questionId}`,
      );
    }
  }

  // Selenium: KbvQuestionPage.clickContinue() uses #continue
  await page.locator(CONTINUE_BUTTON).click();
};

When(
  "the user {string} {string} undergoes the KBV CRI check for {string} confidence",
  async (
    { page },
    userName: string,
    successType: string,
    confidenceLevel: string,
  ): Promise<void> => {
    const validSuccessTypes = ["Successfully", "Unsuccessfully"];
    if (!validSuccessTypes.includes(successType)) {
      throw new Error(
        `Invalid KBV success type "${successType}". Must be one of: ${validSuccessTypes.join(", ")}`,
      );
    }

    const validConfidenceLevels = ["medium", "low"];
    if (!validConfidenceLevels.includes(confidenceLevel)) {
      throw new Error(
        `Invalid confidence level "${confidenceLevel}". Must be one of: ${validConfidenceLevels.join(", ")}`,
      );
    }

    const shouldBeSuccessful = successType === "Successfully";

    // Selenium logic: successful + medium = 3 questions, otherwise 2
    const numberOfQuestions =
      shouldBeSuccessful && confidenceLevel === "medium" ? 3 : 2;

    const user = loadStagingTestUser(userName);

    for (let i = 0; i < numberOfQuestions; i++) {
      await answerKbvQuestion(page, shouldBeSuccessful, user);
    }
  },
);
