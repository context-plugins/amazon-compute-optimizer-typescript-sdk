import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cpuVendorArchitectureSchema, type CpuVendorArchitecture } from "./cpu-vendor-architecture.js";
import {
  effectivePreferredResourceSchema,
  type EffectivePreferredResource,
} from "./effective-preferred-resource.js";
import {
  enhancedInfrastructureMetricsSchema,
  type EnhancedInfrastructureMetrics,
} from "./enhanced-infrastructure-metrics.js";
import {
  externalMetricsPreferenceSchema,
  type ExternalMetricsPreference,
} from "./external-metrics-preference.js";
import { inferredWorkloadTypesSchema, type InferredWorkloadTypes } from "./inferred-workload-types.js";
import {
  instanceSavingsEstimationModeSchema,
  type InstanceSavingsEstimationMode,
} from "./instance-savings-estimation-mode.js";
import { lookBackPeriodSchema, type LookBackPeriod } from "./look-back-period.js";
import { utilizationPreferenceSchema, type UtilizationPreference } from "./utilization-preference.js";

export type EffectiveRecommendationPreferences = {
  /**
   * Describes the CPU vendor and architecture for an instance or Auto Scaling group
   * recommendations. For example, when you specify AWS_ARM64 with: A GetEC2InstanceRecommendations
   * or GetAutoScalingGroupRecommendations request, Compute Optimizer returns recommendations that
   * consist of Graviton instance types only. A GetEC2RecommendationProjectedMetrics request,
   * Compute Optimizer returns projected utilization metrics for Graviton instance type
   * recommendations only. A ExportEC2InstanceRecommendations or
   * ExportAutoScalingGroupRecommendations request, Compute Optimizer exports recommendations that
   * consi
   */
  cpuVendorArchitectures?: CpuVendorArchitecture[];
  /**
   * Describes the activation status of the enhanced infrastructure metrics preference. A status of
   * Active confirms that the preference is applied in the latest recommendation refresh, and a
   * status of Inactive confirms that it's not yet applied to recommendations. For more information,
   * see Enhanced infrastructure metrics in the Compute Optimizer User Guide.
   */
  enhancedInfrastructureMetrics?: EnhancedInfrastructureMetrics;
  /**
   * Describes the activation status of the inferred workload types preference. A status of Active
   * confirms that the preference is applied in the latest recommendation refresh. A status of
   * Inactive confirms that it's not yet applied to recommendations.
   */
  inferredWorkloadTypes?: InferredWorkloadTypes;
  externalMetricsPreference?: ExternalMetricsPreference;
  /**
   * The number of days the utilization metrics of the Amazon Web Services resource are analyzed.
   */
  lookBackPeriod?: LookBackPeriod;
  /**
   * The resource’s CPU and memory utilization preferences, such as threshold and headroom, that are
   * used to generate rightsizing recommendations. This preference is only available for the Amazon
   * EC2 instance resource type.
   */
  utilizationPreferences?: UtilizationPreference[];
  /**
   * The resource type values that are considered as candidates when generating rightsizing
   * recommendations.
   */
  preferredResources?: EffectivePreferredResource[];
  savingsEstimationMode?: InstanceSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveRecommendationPreferencesSchema: Schema<EffectiveRecommendationPreferences> =
  s.object<EffectiveRecommendationPreferences>(
    {
      cpuVendorArchitectures: s.optional(s.array(s.lazy(() => cpuVendorArchitectureSchema))),
      enhancedInfrastructureMetrics: s.optional(s.lazy(() => enhancedInfrastructureMetricsSchema)),
      inferredWorkloadTypes: s.optional(s.lazy(() => inferredWorkloadTypesSchema)),
      externalMetricsPreference: s.optional(s.lazy(() => externalMetricsPreferenceSchema)),
      lookBackPeriod: s.optional(s.lazy(() => lookBackPeriodSchema)),
      utilizationPreferences: s.optional(s.array(s.lazy(() => utilizationPreferenceSchema))),
      preferredResources: s.optional(s.array(s.lazy(() => effectivePreferredResourceSchema))),
      savingsEstimationMode: s.optional(s.lazy(() => instanceSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
