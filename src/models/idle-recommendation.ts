import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  findingAwsComputeOptimizerOperationsApiSchema,
  type FindingAwsComputeOptimizerOperationsApi,
} from "./finding-aws-compute-optimizer-operations-api.js";
import {
  idleSavingsOpportunityAfterDiscountsSchema,
  type IdleSavingsOpportunityAfterDiscounts,
} from "./idle-savings-opportunity-after-discounts.js";
import { idleSavingsOpportunitySchema, type IdleSavingsOpportunity } from "./idle-savings-opportunity.js";
import { idleUtilizationMetricSchema, type IdleUtilizationMetric } from "./idle-utilization-metric.js";
import {
  resourceTypeAwsComputeOptimizerOperationsApiSchema,
  type ResourceTypeAwsComputeOptimizerOperationsApi,
} from "./resource-type-aws-compute-optimizer-operations-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type IdleRecommendation = {
  /** The ARN of the current idle resource. */
  resourceArn?: string;
  /** The unique identifier for the resource. */
  resourceId?: string;
  /** The type of resource that is idle. */
  resourceType?: ResourceTypeAwsComputeOptimizerOperationsApi;
  /** The Amazon Web Services account ID of the idle resource. */
  accountId?: string;
  /** The finding classification of an idle resource. */
  finding?: FindingAwsComputeOptimizerOperationsApi;
  /** A summary of the findings for the resource. */
  findingDescription?: string;
  savingsOpportunity?: IdleSavingsOpportunity;
  savingsOpportunityAfterDiscounts?: IdleSavingsOpportunityAfterDiscounts;
  /** An array of objects that describe the utilization metrics of the idle resource. */
  utilizationMetrics?: IdleUtilizationMetric[];
  /** The number of days the idle resource utilization metrics were analyzed. */
  lookBackPeriodInDays?: number;
  /** The timestamp of when the idle resource recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /** A list of tags assigned to your idle resource recommendations. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleRecommendationSchema: Schema<IdleRecommendation> = s.object<IdleRecommendation>(
  {
    resourceArn: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeAwsComputeOptimizerOperationsApiSchema)),
    accountId: s.optional(s.string()),
    finding: s.optional(s.lazy(() => findingAwsComputeOptimizerOperationsApiSchema)),
    findingDescription: s.optional(s.string()),
    savingsOpportunity: s.optional(s.lazy(() => idleSavingsOpportunitySchema)),
    savingsOpportunityAfterDiscounts: s.optional(s.lazy(() => idleSavingsOpportunityAfterDiscountsSchema)),
    utilizationMetrics: s.optional(s.array(s.lazy(() => idleUtilizationMetricSchema))),
    lookBackPeriodInDays: s.optional(s.float64()),
    lastRefreshTimestamp: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
