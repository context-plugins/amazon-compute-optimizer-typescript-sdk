import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  effectivePreferredResourceSchema,
  type EffectivePreferredResource,
} from "./effective-preferred-resource.js";
import {
  enhancedInfrastructureMetricsRecommendationPreferencesDetailSchema,
  type EnhancedInfrastructureMetricsRecommendationPreferencesDetail,
} from "./enhanced-infrastructure-metrics-recommendation-preferences-detail.js";
import {
  externalMetricsPreferenceSchema,
  type ExternalMetricsPreference,
} from "./external-metrics-preference.js";
import {
  inferredWorkloadTypesRecommendationPreferencesDetailSchema,
  type InferredWorkloadTypesRecommendationPreferencesDetail,
} from "./inferred-workload-types-recommendation-preferences-detail.js";
import {
  lookBackPeriodRecommendationPreferencesDetailSchema,
  type LookBackPeriodRecommendationPreferencesDetail,
} from "./look-back-period-recommendation-preferences-detail.js";
import {
  resourceTypeVariantSwisbdSchema,
  type ResourceTypeVariantSwisbd,
} from "./resource-type-variant-swisbd.js";
import {
  savingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApiSchema,
  type SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi,
} from "./savings-estimation-mode-aws-compute-optimizer-aws-compute-optimizer-api.js";
import { scopeSchema, type Scope } from "./scope.js";
import { utilizationPreferenceSchema, type UtilizationPreference } from "./utilization-preference.js";

export type RecommendationPreferencesDetail = {
  scope?: Scope;
  /**
   * The target resource type of the recommendation preference to create. The Ec2Instance option
   * encompasses standalone instances and instances that are part of Auto Scaling groups. The
   * AutoScalingGroup option encompasses only instances that are part of an Auto Scaling group.
   */
  resourceType?: ResourceTypeVariantSwisbd;
  /**
   * The status of the enhanced infrastructure metrics recommendation preference. When the
   * recommendations page is refreshed, a status of Active confirms that the preference is applied
   * to the recommendations, and a status of Inactive confirms that the preference isn't yet applied
   * to recommendations. For more information, see Enhanced infrastructure metrics in the Compute
   * Optimizer User Guide.
   */
  enhancedInfrastructureMetrics?: EnhancedInfrastructureMetricsRecommendationPreferencesDetail;
  /**
   * The status of the inferred workload types recommendation preference. When the recommendations
   * page is refreshed, a status of Active confirms that the preference is applied to the
   * recommendations, and a status of Inactive confirms that the preference isn't yet applied to
   * recommendations.
   */
  inferredWorkloadTypes?: InferredWorkloadTypesRecommendationPreferencesDetail;
  externalMetricsPreference?: ExternalMetricsPreference;
  /**
   * The preference to control the number of days the utilization metrics of the Amazon Web Services
   * resource are analyzed. If the preference isn’t set, this object is null.
   */
  lookBackPeriod?: LookBackPeriodRecommendationPreferencesDetail;
  /**
   * The preference to control the resource’s CPU utilization threshold, CPU utilization headroom,
   * and memory utilization headroom. If the preference isn’t set, this object is null. This
   * preference is only available for the Amazon EC2 instance resource type.
   */
  utilizationPreferences?: UtilizationPreference[];
  /**
   * The preference to control which resource type values are considered when generating rightsizing
   * recommendations. This object resolves any wildcard expressions and returns the effective list
   * of candidate resource type values. If the preference isn’t set, this object is null.
   */
  preferredResources?: EffectivePreferredResource[];
  /**
   * Describes the savings estimation mode used for calculating savings opportunity. Only the
   * account manager or delegated administrator of your organization can activate this preference.
   */
  savingsEstimationMode?: SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationPreferencesDetailSchema: Schema<RecommendationPreferencesDetail> =
  s.object<RecommendationPreferencesDetail>(
    {
      scope: s.optional(s.lazy(() => scopeSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeVariantSwisbdSchema)),
      enhancedInfrastructureMetrics: s.optional(
        s.lazy(() => enhancedInfrastructureMetricsRecommendationPreferencesDetailSchema),
      ),
      inferredWorkloadTypes: s.optional(
        s.lazy(() => inferredWorkloadTypesRecommendationPreferencesDetailSchema),
      ),
      externalMetricsPreference: s.optional(s.lazy(() => externalMetricsPreferenceSchema)),
      lookBackPeriod: s.optional(s.lazy(() => lookBackPeriodRecommendationPreferencesDetailSchema)),
      utilizationPreferences: s.optional(s.array(s.lazy(() => utilizationPreferenceSchema))),
      preferredResources: s.optional(s.array(s.lazy(() => effectivePreferredResourceSchema))),
      savingsEstimationMode: s.optional(
        s.lazy(() => savingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
