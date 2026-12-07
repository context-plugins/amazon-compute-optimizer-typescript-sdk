import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsEstimatedMonthlySavingsSchema,
  type EcsEstimatedMonthlySavings,
} from "./ecs-estimated-monthly-savings.js";

export type EcsSavingsOpportunityAfterDiscounts = {
  /**
   * The estimated monthly savings possible as a percentage of monthly cost by adopting Compute
   * Optimizer’s Amazon ECS service recommendations. This includes any applicable Savings Plans
   * discounts.
   */
  savingsOpportunityPercentage?: number;
  estimatedMonthlySavings?: EcsEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsSavingsOpportunityAfterDiscountsSchema: Schema<EcsSavingsOpportunityAfterDiscounts> =
  s.object<EcsSavingsOpportunityAfterDiscounts>(
    {
      savingsOpportunityPercentage: s.optional(s.float64()),
      estimatedMonthlySavings: s.optional(s.lazy(() => ecsEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
