import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the inferred workload types recommendation preference to create or update. The
 * inferred workload type feature is active by default. To deactivate it, create a recommendation
 * preference. Specify the Inactive status to deactivate the feature, or specify Active to activate
 * it. For more information, see Inferred workload types in the Compute Optimizer User Guide.
 */
export const InferredWorkloadTypesPutRecommendationPreferencesRequest = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type InferredWorkloadTypesPutRecommendationPreferencesRequest =
  | (typeof InferredWorkloadTypesPutRecommendationPreferencesRequest)[keyof typeof InferredWorkloadTypesPutRecommendationPreferencesRequest]
  | (string & {});

export const inferredWorkloadTypesPutRecommendationPreferencesRequestSchema: EnumSchema<InferredWorkloadTypesPutRecommendationPreferencesRequest> =
  s.enumOf<InferredWorkloadTypesPutRecommendationPreferencesRequest>(
    InferredWorkloadTypesPutRecommendationPreferencesRequest,
  );
