import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ebsSavingsOpportunityAfterDiscountsSchema,
  type EbsSavingsOpportunityAfterDiscounts,
} from "./ebs-savings-opportunity-after-discounts.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";
import { volumeConfigurationSchema, type VolumeConfiguration } from "./volume-configuration.js";

export type VolumeRecommendationOption = {
  configuration?: VolumeConfiguration;
  /**
   * The performance risk of the volume recommendation option. Performance risk is the likelihood of
   * the recommended volume type meeting the performance requirement of your workload. The value
   * ranges from 0 - 4, with 0 meaning that the recommended resource is predicted to always provide
   * enough hardware capability. The higher the performance risk is, the more likely you should
   * validate whether the recommendation will meet the performance requirements of your workload
   * before migrating your resource.
   */
  performanceRisk?: number;
  /** The rank of the volume recommendation option. The top recommendation option is ranked as 1. */
  rank?: number;
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: EbsSavingsOpportunityAfterDiscounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeRecommendationOptionSchema: Schema<VolumeRecommendationOption> =
  s.object<VolumeRecommendationOption>(
    {
      configuration: s.optional(s.lazy(() => volumeConfigurationSchema)),
      performanceRisk: s.optional(s.float64()),
      rank: s.optional(s.int()),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(s.lazy(() => ebsSavingsOpportunityAfterDiscountsSchema)),
    },
    { additionalProperties: s.json() },
  );
