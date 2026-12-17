/**
 * Loader for staging test user JSON data files.
 *
 * The JSON files are copied from ipv-core-tests/src/test/resources/data/
 * and stored in data/staging-test-users/.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export interface StagingTestUser {
  passportNumber: string;
  surname: string;
  firstName: string;
  middleName: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  expDay: string;
  expMonth: string;
  expYear: string;
  postcode: string;
  address: string;
  incorrectAddress: string;
  yearMovedIn: string;
  /** KBV answers keyed by question ID (e.g. Q00002). Values are comma-separated correct label IDs. */
  [kbvQuestionId: string]: string;
}

const DATA_DIR = resolve(__dirname, "staging-test-users");

export const loadStagingTestUser = (userName: string): StagingTestUser => {
  const filePath = resolve(DATA_DIR, `${userName}.json`);
  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as StagingTestUser;
};
