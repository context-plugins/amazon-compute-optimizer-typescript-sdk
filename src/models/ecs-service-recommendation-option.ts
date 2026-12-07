import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRecommendationSchema, type ContainerRecommendation } from "./container-recommendation.js";
import {
  ecsSavingsOpportunityAfterDiscountsSchema,
  type EcsSavingsOpportunityAfterDiscounts,
} from "./ecs-savings-opportunity-after-discounts.js";
import {
  ecsServiceProjectedUtilizationMetricSchema,
  type EcsServiceProjectedUtilizationMetric,
} from "./ecs-service-projected-utilization-metric.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";

export type EcsServiceRecommendationOption = {
  /** The memory size of the Amazon ECS service recommendation option. */
  memory?: number;
  /** The CPU size of the Amazon ECS service recommendation option. */
  cpu?: number;
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: EcsSavingsOpportunityAfterDiscounts;
  /**
   * An array of objects that describe the projected utilization metrics of the Amazon ECS service
   * recommendation option.
   */
  projectedUtilizationMetrics?: EcsServiceProjectedUtilizationMetric[];
  /**
   * The CPU and memory size recommendations for the containers within the task of your Amazon ECS
   * service.
   */
  containerRecommendations?: ContainerRecommendation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceRecommendationOptionSchema: Schema<EcsServiceRecommendationOption> =
  s.object<EcsServiceRecommendationOption>(
    {
      memory: s.optional(s.int()),
      cpu: s.optional(s.int()),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(s.lazy(() => ecsSavingsOpportunityAfterDiscountsSchema)),
      projectedUtilizationMetrics: s.optional(
        s.array(s.lazy(() => ecsServiceProjectedUtilizationMetricSchema)),
      ),
      containerRecommendations: s.optional(s.array(s.lazy(() => containerRecommendationSchema))),
    },
    { additionalProperties: s.json() },
  );
