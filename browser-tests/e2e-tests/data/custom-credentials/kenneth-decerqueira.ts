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

// personalNumber and issuedBy match the values used by the DVLA CRI stub
// entry "Kenneth Decerqueira (Valid) DVLA Licence".
const kennethDecerqueiraDvlaPermit = (): DrivingPermitDetailsClass =>
  drivingPermit("DECER607085K99AE", "DVLA", {
    issueNumber: "17",
    fullAddress: "8 HADLEY ROAD BATH BA2 5AA",
  });

export const kennethDecerquieraPassport = (): IdentityCheckSubjectClass => ({
  name: [kennethDecerquieraName],
  birthDate: [kennethDecerqueiraBirthDate],
  passport: [kennethDecerquieraUkPassport],
});

export const kennethDecerqueiraDrivingLicence =
  (): IdentityCheckSubjectClass => ({
    name: [kennethDecerquieraName],
    birthDate: [kennethDecerqueiraBirthDate],
    drivingPermit: [kennethDecerqueiraDvlaPermit()],
  });
