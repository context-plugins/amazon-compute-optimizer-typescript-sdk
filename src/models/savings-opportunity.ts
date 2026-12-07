import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { estimatedMonthlySavingsSchema, type EstimatedMonthlySavings } from "./estimated-monthly-savings.js";

export type SavingsOpportunity = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost by adopting Compute
   * Optimizer recommendations for a given resource.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: EstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsOpportunitySchema: Schema<SavingsOpportunity> = s.object<SavingsOpportunity>(
  {
    savingsOpportunityPercentage: s.optional(s.float64()),
    estimatedMonthlySavings: s.optional(s.lazy(() => estimatedMonthlySavingsSchema)),
  },
  { additionalProperties: s.json() },
);
