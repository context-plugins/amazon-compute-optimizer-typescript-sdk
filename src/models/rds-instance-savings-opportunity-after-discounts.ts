import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsInstanceEstimatedMonthlySavingsSchema,
  type RdsInstanceEstimatedMonthlySavings,
} from "./rds-instance-estimated-monthly-savings.js";

export type RdsInstanceSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost by adopting Compute
   * Optimizer’s DB instance recommendations. This includes any applicable Savings Plans discounts.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: RdsInstanceEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsInstanceSavingsOpportunityAfterDiscountsSchema: Schema<RdsInstanceSavingsOpportunityAfterDiscounts> =
  s.object<RdsInstanceSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => rdsInstanceEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
