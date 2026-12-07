import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ebsEstimatedMonthlySavingsSchema,
  type EbsEstimatedMonthlySavings,
} from "./ebs-estimated-monthly-savings.js";

export type EbsSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost after applying the
   * specific discounts. This saving can be achieved by adopting Compute Optimizer’s Amazon EBS
   * volume recommendations.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: EbsEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsSavingsOpportunityAfterDiscountsSchema: Schema<EbsSavingsOpportunityAfterDiscounts> =
  s.object<EbsSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => ebsEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
