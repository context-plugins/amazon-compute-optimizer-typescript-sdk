import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsInstanceSavingsOpportunityAfterDiscountsSchema,
  type RdsInstanceSavingsOpportunityAfterDiscounts,
} from "./rds-instance-savings-opportunity-after-discounts.js";
import { rdsdbUtilizationMetricSchema, type RdsdbUtilizationMetric } from "./rdsdb-utilization-metric.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";

export type RdsdbInstanceRecommendationOption = {
  /**
   * Describes the DB instance class recommendation option for your Amazon Aurora or RDS database.
   */
  dbInstanceClass?: string;
  /**
   * An array of objects that describe the projected utilization metrics of the DB instance
   * recommendation option.
   */
  projectedUtilizationMetrics?: RdsdbUtilizationMetric[];
  /** The performance risk of the DB instance recommendation option. */
  performanceRisk?: number;
  /** The rank identifier of the DB instance recommendation option. */
  rank?: number;
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: RdsInstanceSavingsOpportunityAfterDiscounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsdbInstanceRecommendationOptionSchema: Schema<RdsdbInstanceRecommendationOption> =
  s.object<RdsdbInstanceRecommendationOption>(
    {
      dbInstanceClass: s.optional(s.string()),
      projectedUtilizationMetrics: s.optional(s.array(s.lazy(() => rdsdbUtilizationMetricSchema))),
      performanceRisk: s.optional(s.float64()),
      rank: s.optional(s.int()),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(
        s.lazy(() => rdsInstanceSavingsOpportunityAfterDiscountsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
