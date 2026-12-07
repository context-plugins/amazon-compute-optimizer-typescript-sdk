import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The recommended license type associated with the instance. */
export const LicenseModelLicenseRecommendationOption = {
  LicenseIncluded: "LicenseIncluded",
  BringYourOwnLicense: "BringYourOwnLicense",
} as const;
export type LicenseModelLicenseRecommendationOption =
  | (typeof LicenseModelLicenseRecommendationOption)[keyof typeof LicenseModelLicenseRecommendationOption]
  | (string & {});

export const licenseModelLicenseRecommendationOptionSchema: EnumSchema<LicenseModelLicenseRecommendationOption> =
  s.enumOf<LicenseModelLicenseRecommendationOption>(LicenseModelLicenseRecommendationOption);
