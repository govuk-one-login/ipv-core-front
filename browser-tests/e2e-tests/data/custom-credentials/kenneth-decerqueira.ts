import { drivingPermit, nameParts } from "../cri-stub-data-builders";
import {
  BirthDateClass,
  DrivingPermitDetailsClass,
  IdentityCheckSubjectClass,
  PassportDetailsClass,
} from "@govuk-one-login/data-vocab/credentials";

const kennethDecerquieraName = nameParts(["Kenneth"], "Decerqueira");

const kennethDecerqueiraBirthDate: BirthDateClass = { value: "1965-07-08" };

const kennethDecerquieraUkPassport: PassportDetailsClass = {
  documentNumber: "321654987",
  expiryDate: "2030-01-01",
  icaoIssuerCode: "GBR",
};

export const kennethDecerquieraPassport = (): IdentityCheckSubjectClass => ({
  name: [kennethDecerquieraName],
  birthDate: [kennethDecerqueiraBirthDate],
  passport: [kennethDecerquieraUkPassport],
});

// Driving licence credential for Kenneth Decerqueira (DVLA).
// personalNumber and issuedBy match the values used by the DVLA CRI stub
// entry "Kenneth Decerqueira (Valid) DVLA Licence".
const kennethDecerqueiraDvlaPermit = (
  overrides?: Partial<DrivingPermitDetailsClass>,
): DrivingPermitDetailsClass =>
  drivingPermit("DECER607085K99AE", "DVLA", {
    issueNumber: "17",
    fullAddress: "8 HADLEY ROAD BATH BA2 5AA",
    ...overrides,
  });

export const kennethDecerqueiraDrivingLicence =
  (): IdentityCheckSubjectClass => ({
    name: [kennethDecerquieraName],
    birthDate: [kennethDecerqueiraBirthDate],
    drivingPermit: [kennethDecerqueiraDvlaPermit()],
  });

/**
 * Returns a DL credential subject whose driving permit expired 182 days ago.
 * This replicates the Selenium `produceDcmawAsyncVcExpiredDL` behaviour, which
 * set `driving_permit_expiry_date` to `now - 182 days`.
 */
export const kennethDecerqueiraDrivingLicenceExpired =
  (): IdentityCheckSubjectClass => {
    const expiredDate = new Date();
    expiredDate.setDate(expiredDate.getDate() - 182);
    const expiryDate = expiredDate.toISOString().split("T")[0];

    return {
      name: [kennethDecerquieraName],
      birthDate: [kennethDecerqueiraBirthDate],
      drivingPermit: [kennethDecerqueiraDvlaPermit({ expiryDate })],
    };
  };
