import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaEstimatedMonthlySavingsSchema,
  type LambdaEstimatedMonthlySavings,
} from "./lambda-estimated-monthly-savings.js";

export type LambdaSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost by adopting Compute
   * Optimizer’s Lambda function recommendations. This includes any applicable Savings Plans
   * discounts.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: LambdaEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaSavingsOpportunityAfterDiscountsSchema: Schema<LambdaSavingsOpportunityAfterDiscounts> =
  s.object<LambdaSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => lambdaEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
