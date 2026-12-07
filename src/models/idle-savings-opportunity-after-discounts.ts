import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idleEstimatedMonthlySavingsSchema,
  type IdleEstimatedMonthlySavings,
} from "./idle-estimated-monthly-savings.js";

export type IdleSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost by adopting Compute
   * Optimizer's idle resource recommendations. This includes any applicable discounts.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: IdleEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleSavingsOpportunityAfterDiscountsSchema: Schema<IdleSavingsOpportunityAfterDiscounts> =
  s.object<IdleSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => idleEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
