import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupEstimatedMonthlySavingsSchema,
  type AutoScalingGroupEstimatedMonthlySavings,
} from "./auto-scaling-group-estimated-monthly-savings.js";

export type AutoScalingGroupSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost after applying the
   * Savings Plans and Reserved Instances discounts. This saving can be achieved by adopting Compute
   * Optimizer’s Auto Scaling group recommendations.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: AutoScalingGroupEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupSavingsOpportunityAfterDiscountsSchema: Schema<AutoScalingGroupSavingsOpportunityAfterDiscounts> =
  s.object<AutoScalingGroupSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => autoScalingGroupEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
