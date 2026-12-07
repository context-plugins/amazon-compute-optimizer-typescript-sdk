import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceEstimatedMonthlySavingsSchema,
  type InstanceEstimatedMonthlySavings,
} from "./instance-estimated-monthly-savings.js";

export type InstanceSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost after applying the
   * Savings Plans and Reserved Instances discounts. This saving can be achieved by adopting Compute
   * Optimizer’s EC2 instance recommendations.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: InstanceEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSavingsOpportunityAfterDiscountsSchema: Schema<InstanceSavingsOpportunityAfterDiscounts> =
  s.object<InstanceSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => instanceEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
