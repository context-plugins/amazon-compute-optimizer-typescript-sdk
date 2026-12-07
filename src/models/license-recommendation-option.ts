import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseEditionLicenseRecommendationOptionSchema,
  type LicenseEditionLicenseRecommendationOption,
} from "./license-edition-license-recommendation-option.js";
import {
  licenseModelLicenseRecommendationOptionSchema,
  type LicenseModelLicenseRecommendationOption,
} from "./license-model-license-recommendation-option.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";

export type LicenseRecommendationOption = {
  /**
   * The rank of the license recommendation option. The top recommendation option is ranked as 1.
   */
  rank?: number;
  /** The operating system of a license recommendation option. */
  operatingSystem?: string;
  /** The recommended edition of the license for the application that runs on the instance. */
  licenseEdition?: LicenseEditionLicenseRecommendationOption;
  /** The recommended license type associated with the instance. */
  licenseModel?: LicenseModelLicenseRecommendationOption;
  savingsOpportunity?: SavingsOpportunity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseRecommendationOptionSchema: Schema<LicenseRecommendationOption> =
  s.object<LicenseRecommendationOption>(
    {
      rank: s.optional(s.int()),
      operatingSystem: s.optional(s.string()),
      licenseEdition: s.optional(s.lazy(() => licenseEditionLicenseRecommendationOptionSchema)),
      licenseModel: s.optional(s.lazy(() => licenseModelLicenseRecommendationOptionSchema)),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
    },
    { additionalProperties: s.json() },
  );
