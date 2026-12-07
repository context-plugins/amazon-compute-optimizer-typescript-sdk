import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentPerformanceRiskVolumeRecommendationSchema,
  type CurrentPerformanceRiskVolumeRecommendation,
} from "./current-performance-risk-volume-recommendation.js";
import {
  ebsEffectiveRecommendationPreferencesSchema,
  type EbsEffectiveRecommendationPreferences,
} from "./ebs-effective-recommendation-preferences.js";
import { ebsUtilizationMetricSchema, type EbsUtilizationMetric } from "./ebs-utilization-metric.js";
import {
  findingVolumeRecommendationSchema,
  type FindingVolumeRecommendation,
} from "./finding-volume-recommendation.js";
import { tagSchema, type Tag } from "./tag.js";
import { volumeConfigurationSchema, type VolumeConfiguration } from "./volume-configuration.js";
import {
  volumeRecommendationOptionSchema,
  type VolumeRecommendationOption,
} from "./volume-recommendation-option.js";

export type VolumeRecommendation = {
  /** The Amazon Resource Name (ARN) of the current volume. */
  volumeArn?: string;
  /** The Amazon Web Services account ID of the volume. */
  accountId?: string;
  currentConfiguration?: VolumeConfiguration;
  /**
   * The finding classification of the volume. Findings for volumes include: NotOptimized —A volume
   * is considered not optimized when Compute Optimizer identifies a recommendation that can provide
   * better performance for your workload. Optimized —An volume is considered optimized when Compute
   * Optimizer determines that the volume is correctly provisioned to run your workload based on the
   * chosen volume type. For optimized resources, Compute Optimizer might recommend a new generation
   * volume type.
   */
  finding?: FindingVolumeRecommendation;
  /** An array of objects that describe the utilization metrics of the volume. */
  utilizationMetrics?: EbsUtilizationMetric[];
  /** The number of days for which utilization metrics were analyzed for the volume. */
  lookBackPeriodInDays?: number;
  /** An array of objects that describe the recommendation options for the volume. */
  volumeRecommendationOptions?: VolumeRecommendationOption[];
  /** The timestamp of when the volume recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /**
   * The risk of the current EBS volume not meeting the performance needs of its workloads. The
   * higher the risk, the more likely the current EBS volume doesn't have sufficient capacity.
   */
  currentPerformanceRisk?: CurrentPerformanceRiskVolumeRecommendation;
  effectiveRecommendationPreferences?: EbsEffectiveRecommendationPreferences;
  /** A list of tags assigned to your Amazon EBS volume recommendations. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeRecommendationSchema: Schema<VolumeRecommendation> = s.object<VolumeRecommendation>(
  {
    volumeArn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    currentConfiguration: s.optional(s.lazy(() => volumeConfigurationSchema)),
    finding: s.optional(s.lazy(() => findingVolumeRecommendationSchema)),
    utilizationMetrics: s.optional(s.array(s.lazy(() => ebsUtilizationMetricSchema))),
    lookBackPeriodInDays: s.optional(s.float64()),
    volumeRecommendationOptions: s.optional(s.array(s.lazy(() => volumeRecommendationOptionSchema))),
    lastRefreshTimestamp: s.optional(s.dateTime()),
    currentPerformanceRisk: s.optional(s.lazy(() => currentPerformanceRiskVolumeRecommendationSchema)),
    effectiveRecommendationPreferences: s.optional(s.lazy(() => ebsEffectiveRecommendationPreferencesSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
