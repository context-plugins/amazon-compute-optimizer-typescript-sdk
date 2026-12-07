import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The license type associated with the instance. */
export const LicenseModel = {
  LicenseIncluded: "LicenseIncluded",
  BringYourOwnLicense: "BringYourOwnLicense",
} as const;
export type LicenseModel = (typeof LicenseModel)[keyof typeof LicenseModel] | (string & {});

export const licenseModelSchema: EnumSchema<LicenseModel> = s.enumOf<LicenseModel>(LicenseModel);
