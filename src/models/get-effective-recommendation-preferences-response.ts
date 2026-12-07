import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  effectivePreferredResourceSchema,
  type EffectivePreferredResource,
} from "./effective-preferred-resource.js";
import {
  enhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponseSchema,
  type EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse,
} from "./enhanced-infrastructure-metrics-get-effective-recommendation-preferences-response.js";
import {
  externalMetricsPreferenceSchema,
  type ExternalMetricsPreference,
} from "./external-metrics-preference.js";
import {
  lookBackPeriodGetEffectiveRecommendationPreferencesResponseSchema,
  type LookBackPeriodGetEffectiveRecommendationPreferencesResponse,
} from "./look-back-period-get-effective-recommendation-preferences-response.js";
import { utilizationPreferenceSchema, type UtilizationPreference } from "./utilization-preference.js";

export type GetEffectiveRecommendationPreferencesResponse = {
  /**
   * The status of the enhanced infrastructure metrics recommendation preference. Considers all
   * applicable preferences that you might have set at the resource, account, and organization
   * level. A status of Active confirms that the preference is applied in the latest recommendation
   * refresh, and a status of Inactive confirms that it's not yet applied to recommendations. To
   * validate whether the preference is applied to your last generated set of recommendations,
   * review the effectiveRecommendationPreferences value in the response of the
   * GetAutoScalingGroupRecommendations and GetEC2InstanceRecommendation
   */
  enhancedInfrastructureMetrics?: EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse;
  externalMetricsPreference?: ExternalMetricsPreference;
  /**
   * The number of days the utilization metrics of the Amazon Web Services resource are analyzed. To
   * validate that the preference is applied to your last generated set of recommendations, review
   * the effectiveRecommendationPreferences value in the response of the
   * GetAutoScalingGroupRecommendations, GetEC2InstanceRecommendations, GetEBSVolumeRecommendations,
   * GetECSServiceRecommendations, or GetRDSDatabaseRecommendations actions.
   */
  lookBackPeriod?: LookBackPeriodGetEffectiveRecommendationPreferencesResponse;
  /**
   * The resource’s CPU and memory utilization preferences, such as threshold and headroom, that
   * were used to generate rightsizing recommendations. It considers all applicable preferences that
   * you set at the resource, account, and organization level. To validate that the preference is
   * applied to your last generated set of recommendations, review the
   * effectiveRecommendationPreferences value in the response of the
   * GetAutoScalingGroupRecommendations or GetEC2InstanceRecommendations actions.
   */
  utilizationPreferences?: UtilizationPreference[];
  /**
   * The resource type values that are considered as candidates when generating rightsizing
   * recommendations. This object resolves any wildcard expressions and returns the effective list
   * of candidate resource type values. It also considers all applicable preferences that you set at
   * the resource, account, and organization level. To validate that the preference is applied to
   * your last generated set of recommendations, review the effectiveRecommendationPreferences value
   * in the response of the GetAutoScalingGroupRecommendations or GetEC2InstanceRecommendations
   * actions.
   */
  preferredResources?: EffectivePreferredResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEffectiveRecommendationPreferencesResponseSchema: Schema<GetEffectiveRecommendationPreferencesResponse> =
  s.object<GetEffectiveRecommendationPreferencesResponse>(
    {
      enhancedInfrastructureMetrics: s.optional(
        s.lazy(() => enhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponseSchema),
      ),
      externalMetricsPreference: s.optional(s.lazy(() => externalMetricsPreferenceSchema)),
      lookBackPeriod: s.optional(
        s.lazy(() => lookBackPeriodGetEffectiveRecommendationPreferencesResponseSchema),
      ),
      utilizationPreferences: s.optional(s.array(s.lazy(() => utilizationPreferenceSchema))),
      preferredResources: s.optional(s.array(s.lazy(() => effectivePreferredResourceSchema))),
    },
    { additionalProperties: s.json() },
  );
