import { drivingPermit, nameParts } from "../cri-stub-data-builders";
import {
  DrivingPermitDetailsClass,
  IdentityCheckSubjectClass,
} from "@govuk-one-login/data-vocab/credentials";
import { toIsoDateString } from "../../helpers/date-helpers";
import data from "./kenneth-decerqueira.json";

const kennethDecerquieraName = nameParts([data.firstName], data.lastName);

const kennethDecerqueiraDvlaPermit = (
  overrides?: Partial<DrivingPermitDetailsClass>,
): DrivingPermitDetailsClass =>
  drivingPermit(
    data.drivingLicence.personalNumber,
    data.drivingLicence.issuedBy,
    {
      issueNumber: data.drivingLicence.issueNumber,
      fullAddress: data.drivingLicence.fullAddress,
      ...overrides,
    },
  );

export const kennethDecerquieraPassport = (): IdentityCheckSubjectClass => ({
  name: [kennethDecerquieraName],
  birthDate: [{ value: data.dateOfBirth }],
  passport: [data.passport],
});

// personalNumber and issuedBy match the values used by the DVLA CRI stub
// entry "Kenneth Decerqueira (Valid) DVLA Licence".
export const kennethDecerqueiraDrivingLicence =
  (): IdentityCheckSubjectClass => ({
    name: [kennethDecerquieraName],
    birthDate: [{ value: data.dateOfBirth }],
    drivingPermit: [kennethDecerqueiraDvlaPermit()],
  });

export const kennethDecerqueiraDrivingLicenceExpired = (
  daysExpired: number,
): IdentityCheckSubjectClass => {
  const expiredDate = new Date();
  expiredDate.setDate(expiredDate.getDate() - daysExpired);
  const expiryDate = toIsoDateString(expiredDate);

  return {
    name: [kennethDecerquieraName],
    birthDate: [{ value: data.dateOfBirth }],
    drivingPermit: [kennethDecerqueiraDvlaPermit({ expiryDate })],
  };
};
