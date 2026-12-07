import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The recommended edition of the license for the application that runs on the instance. */
export const LicenseEditionLicenseRecommendationOption = {
  Enterprise: "Enterprise",
  Standard: "Standard",
  Free: "Free",
  NoLicenseEditionFound: "NoLicenseEditionFound",
} as const;
export type LicenseEditionLicenseRecommendationOption =
  | (typeof LicenseEditionLicenseRecommendationOption)[keyof typeof LicenseEditionLicenseRecommendationOption]
  | (string & {});

export const licenseEditionLicenseRecommendationOptionSchema: EnumSchema<LicenseEditionLicenseRecommendationOption> =
  s.enumOf<LicenseEditionLicenseRecommendationOption>(LicenseEditionLicenseRecommendationOption);
