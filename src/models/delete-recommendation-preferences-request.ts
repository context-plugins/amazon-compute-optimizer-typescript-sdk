import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationPreferenceNameSchema,
  type RecommendationPreferenceName,
} from "./recommendation-preference-name.js";
import {
  resourceTypeAwsComputeOptimizerAwsComputeOptimizerApiSchema,
  type ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi,
} from "./resource-type-aws-compute-optimizer-aws-compute-optimizer-api.js";
import { scopeSchema, type Scope } from "./scope.js";

export type DeleteRecommendationPreferencesRequest = {
  /**
   * The target resource type of the recommendation preference to delete. The Ec2Instance option
   * encompasses standalone instances and instances that are part of Auto Scaling groups. The
   * AutoScalingGroup option encompasses only instances that are part of an Auto Scaling group.
   */
  resourceType: ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi;
  scope?: Scope;
  /** The name of the recommendation preference to delete. */
  recommendationPreferenceNames: RecommendationPreferenceName[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRecommendationPreferencesRequestSchema: Schema<DeleteRecommendationPreferencesRequest> =
  s.object<DeleteRecommendationPreferencesRequest>(
    {
      resourceType: resourceTypeAwsComputeOptimizerAwsComputeOptimizerApiSchema,
      scope: s.optional(s.lazy(() => scopeSchema)),
      recommendationPreferenceNames: s.array(s.lazy(() => recommendationPreferenceNameSchema)),
    },
    { additionalProperties: s.json() },
  );
