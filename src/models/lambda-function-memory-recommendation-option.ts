import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaFunctionMemoryProjectedMetricSchema,
  type LambdaFunctionMemoryProjectedMetric,
} from "./lambda-function-memory-projected-metric.js";
import {
  lambdaSavingsOpportunityAfterDiscountsSchema,
  type LambdaSavingsOpportunityAfterDiscounts,
} from "./lambda-savings-opportunity-after-discounts.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";

export type LambdaFunctionMemoryRecommendationOption = {
  /**
   * The rank of the function recommendation option. The top recommendation option is ranked as 1.
   */
  rank?: number;
  /** The memory size, in MB, of the function recommendation option. */
  memorySize?: number;
  /**
   * An array of objects that describe the projected utilization metrics of the function
   * recommendation option.
   */
  projectedUtilizationMetrics?: LambdaFunctionMemoryProjectedMetric[];
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: LambdaSavingsOpportunityAfterDiscounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionMemoryRecommendationOptionSchema: Schema<LambdaFunctionMemoryRecommendationOption> =
  s.object<LambdaFunctionMemoryRecommendationOption>(
    {
      rank: s.optional(s.int()),
      memorySize: s.optional(s.int()),
      projectedUtilizationMetrics: s.optional(
        s.array(s.lazy(() => lambdaFunctionMemoryProjectedMetricSchema)),
      ),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(
        s.lazy(() => lambdaSavingsOpportunityAfterDiscountsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
