import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enhancedInfrastructureMetricsPutRecommendationPreferencesRequestSchema,
  type EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest,
} from "./enhanced-infrastructure-metrics-put-recommendation-preferences-request.js";
import {
  externalMetricsPreferenceSchema,
  type ExternalMetricsPreference,
} from "./external-metrics-preference.js";
import {
  inferredWorkloadTypesPutRecommendationPreferencesRequestSchema,
  type InferredWorkloadTypesPutRecommendationPreferencesRequest,
} from "./inferred-workload-types-put-recommendation-preferences-request.js";
import {
  lookBackPeriodPutRecommendationPreferencesRequestSchema,
  type LookBackPeriodPutRecommendationPreferencesRequest,
} from "./look-back-period-put-recommendation-preferences-request.js";
import { preferredResourceSchema, type PreferredResource } from "./preferred-resource.js";
import {
  resourceTypeVariantSwisbdSchema,
  type ResourceTypeVariantSwisbd,
} from "./resource-type-variant-swisbd.js";
import {
  savingsEstimationModePutRecommendationPreferencesRequestSchema,
  type SavingsEstimationModePutRecommendationPreferencesRequest,
} from "./savings-estimation-mode-put-recommendation-preferences-request.js";
import { scopeSchema, type Scope } from "./scope.js";
import { utilizationPreferenceSchema, type UtilizationPreference } from "./utilization-preference.js";

export type PutRecommendationPreferencesRequest = {
  /**
   * The target resource type of the recommendation preference to create. The Ec2Instance option
   * encompasses standalone instances and instances that are part of Auto Scaling groups. The
   * AutoScalingGroup option encompasses only instances that are part of an Auto Scaling group.
   */
  resourceType: ResourceTypeVariantSwisbd;
  scope?: Scope;
  /**
   * The status of the enhanced infrastructure metrics recommendation preference to create or
   * update. Specify the Active status to activate the preference, or specify Inactive to deactivate
   * the preference. For more information, see Enhanced infrastructure metrics in the Compute
   * Optimizer User Guide.
   */
  enhancedInfrastructureMetrics?: EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest;
  /**
   * The status of the inferred workload types recommendation preference to create or update. The
   * inferred workload type feature is active by default. To deactivate it, create a recommendation
   * preference. Specify the Inactive status to deactivate the feature, or specify Active to
   * activate it. For more information, see Inferred workload types in the Compute Optimizer User
   * Guide.
   */
  inferredWorkloadTypes?: InferredWorkloadTypesPutRecommendationPreferencesRequest;
  externalMetricsPreference?: ExternalMetricsPreference;
  /**
   * The preference to control the number of days the utilization metrics of the Amazon Web Services
   * resource are analyzed. When this preference isn't specified, we use the default value DAYS_14.
   * You can only set this preference for the Amazon EC2 instance, Auto Scaling group, Amazon EBS
   * volume, Amazon ECS service on Fargate, Amazon RDS DB instance, and Aurora DB cluster storage
   * resource types. Lookback period preferences for Amazon EC2 instances, Amazon EBS volumes,
   * Amazon ECS services, Amazon RDS DB instances, and Aurora DB cluster storage resource types can
   * be set at the organization, account, a
   */
  lookBackPeriod?: LookBackPeriodPutRecommendationPreferencesRequest;
  /**
   * The preference to control the resource’s CPU utilization threshold, CPU utilization headroom,
   * and memory utilization headroom. When this preference isn't specified, we use the following
   * default values. CPU utilization: P99_5 for threshold PERCENT_20 for headroom Memory
   * utilization: PERCENT_20 for headroom You can only set CPU and memory utilization preferences
   * for the Amazon EC2 instance resource type. The threshold setting isn’t available for memory
   * utilization.
   */
  utilizationPreferences?: UtilizationPreference[];
  /**
   * The preference to control which resource type values are considered when generating rightsizing
   * recommendations. You can specify this preference as a combination of include and exclude lists.
   * You must specify either an includeList or excludeList. If the preference is an empty set of
   * resource type values, an error occurs. You can only set this preference for the Amazon EC2
   * instance, Auto Scaling group, Amazon EBS volume, Amazon ECS service, Amazon RDS DB instance,
   * and Aurora DB cluster storage resource types.
   */
  preferredResources?: PreferredResource[];
  /**
   * The status of the savings estimation mode preference to create or update. Specify the
   * AfterDiscounts status to activate the preference, or specify BeforeDiscounts to deactivate the
   * preference. Only the account manager or delegated administrator of your organization can
   * activate this preference. For more information, see Savings estimation mode in the Compute
   * Optimizer User Guide.
   */
  savingsEstimationMode?: SavingsEstimationModePutRecommendationPreferencesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRecommendationPreferencesRequestSchema: Schema<PutRecommendationPreferencesRequest> =
  s.object<PutRecommendationPreferencesRequest>(
    {
      resourceType: resourceTypeVariantSwisbdSchema,
      scope: s.optional(s.lazy(() => scopeSchema)),
      enhancedInfrastructureMetrics: s.optional(
        s.lazy(() => enhancedInfrastructureMetricsPutRecommendationPreferencesRequestSchema),
      ),
      inferredWorkloadTypes: s.optional(
        s.lazy(() => inferredWorkloadTypesPutRecommendationPreferencesRequestSchema),
      ),
      externalMetricsPreference: s.optional(s.lazy(() => externalMetricsPreferenceSchema)),
      lookBackPeriod: s.optional(s.lazy(() => lookBackPeriodPutRecommendationPreferencesRequestSchema)),
      utilizationPreferences: s.optional(s.array(s.lazy(() => utilizationPreferenceSchema))),
      preferredResources: s.optional(s.array(s.lazy(() => preferredResourceSchema))),
      savingsEstimationMode: s.optional(
        s.lazy(() => savingsEstimationModePutRecommendationPreferencesRequestSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
