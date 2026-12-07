import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentPerformanceRiskRatingsSchema,
  type CurrentPerformanceRiskRatings,
} from "./current-performance-risk-ratings.js";
import { idleSummarySchema, type IdleSummary } from "./idle-summary.js";
import { inferredWorkloadSavingSchema, type InferredWorkloadSaving } from "./inferred-workload-saving.js";
import {
  recommendationResourceTypeSchema,
  type RecommendationResourceType,
} from "./recommendation-resource-type.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";
import { summarySchema, type Summary } from "./summary.js";

export type RecommendationSummary = {
  /** An array of objects that describe a recommendation summary. */
  summaries?: Summary[];
  /** Describes the findings summary of the idle resources. */
  idleSummaries?: IdleSummary[];
  /** The resource type that the recommendation summary applies to. */
  recommendationResourceType?: RecommendationResourceType;
  /** The Amazon Web Services account ID of the recommendation summary. */
  accountId?: string;
  savingsOpportunity?: SavingsOpportunity;
  idleSavingsOpportunity?: SavingsOpportunity;
  aggregatedSavingsOpportunity?: SavingsOpportunity;
  currentPerformanceRiskRatings?: CurrentPerformanceRiskRatings;
  /**
   * An array of objects that describes the estimated monthly saving amounts for the instances
   * running on the specified inferredWorkloadTypes. The array contains the top five savings
   * opportunites for the instances that run inferred workload types.
   */
  inferredWorkloadSavings?: InferredWorkloadSaving[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSummarySchema: Schema<RecommendationSummary> = s.object<RecommendationSummary>(
  {
    summaries: s.optional(s.array(s.lazy(() => summarySchema))),
    idleSummaries: s.optional(s.array(s.lazy(() => idleSummarySchema))),
    recommendationResourceType: s.optional(s.lazy(() => recommendationResourceTypeSchema)),
    accountId: s.optional(s.string()),
    savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
    idleSavingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
    aggregatedSavingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
    currentPerformanceRiskRatings: s.optional(s.lazy(() => currentPerformanceRiskRatingsSchema)),
    inferredWorkloadSavings: s.optional(s.array(s.lazy(() => inferredWorkloadSavingSchema))),
  },
  { additionalProperties: s.json() },
);
