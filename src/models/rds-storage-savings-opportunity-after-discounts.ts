import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsStorageEstimatedMonthlySavingsSchema,
  type RdsStorageEstimatedMonthlySavings,
} from "./rds-storage-estimated-monthly-savings.js";

export type RdsStorageSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost by adopting Compute
   * Optimizer’s DB instance storage recommendations. This includes any applicable Savings Plans
   * discounts.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: RdsStorageEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsStorageSavingsOpportunityAfterDiscountsSchema: Schema<RdsStorageSavingsOpportunityAfterDiscounts> =
  s.object<RdsStorageSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => rdsStorageEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
