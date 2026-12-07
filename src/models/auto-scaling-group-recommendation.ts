import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupConfigurationSchema,
  type AutoScalingGroupConfiguration,
} from "./auto-scaling-group-configuration.js";
import {
  autoScalingGroupRecommendationOptionSchema,
  type AutoScalingGroupRecommendationOption,
} from "./auto-scaling-group-recommendation-option.js";
import { currentPerformanceRiskSchema, type CurrentPerformanceRisk } from "./current-performance-risk.js";
import {
  effectiveRecommendationPreferencesSchema,
  type EffectiveRecommendationPreferences,
} from "./effective-recommendation-preferences.js";
import { findingSchema, type Finding } from "./finding.js";
import { gpuInfoSchema, type GpuInfo } from "./gpu-info.js";
import {
  inferredWorkloadTypesAmazonEmrSchema,
  type InferredWorkloadTypesAmazonEmr,
} from "./inferred-workload-types-amazon-emr.js";
import { utilizationMetricSchema, type UtilizationMetric } from "./utilization-metric.js";

export type AutoScalingGroupRecommendation = {
  /** The Amazon Web Services account ID of the Auto Scaling group. */
  accountId?: string;
  /** The Amazon Resource Name (ARN) of the Auto Scaling group. */
  autoScalingGroupArn?: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /**
   * The finding classification of the Auto Scaling group. Findings for Auto Scaling groups include:
   * NotOptimized —An Auto Scaling group is considered not optimized when Compute Optimizer
   * identifies a recommendation that can provide better performance for your workload. Optimized
   * —An Auto Scaling group is considered optimized when Compute Optimizer determines that the group
   * is correctly provisioned to run your workload based on the chosen instance type. For optimized
   * resources, Compute Optimizer might recommend a new generation instance type.
   */
  finding?: Finding;
  /** An array of objects that describe the utilization metrics of the Auto Scaling group. */
  utilizationMetrics?: UtilizationMetric[];
  /** The number of days for which utilization metrics were analyzed for the Auto Scaling group. */
  lookBackPeriodInDays?: number;
  currentConfiguration?: AutoScalingGroupConfiguration;
  currentInstanceGpuInfo?: GpuInfo;
  /** An array of objects that describe the recommendation options for the Auto Scaling group. */
  recommendationOptions?: AutoScalingGroupRecommendationOption[];
  /** The timestamp of when the Auto Scaling group recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /**
   * The risk of the current Auto Scaling group not meeting the performance needs of its workloads.
   * The higher the risk, the more likely the current Auto Scaling group configuration has
   * insufficient capacity and cannot meet workload requirements.
   */
  currentPerformanceRisk?: CurrentPerformanceRisk;
  effectiveRecommendationPreferences?: EffectiveRecommendationPreferences;
  /**
   * The applications that might be running on the instances in the Auto Scaling group as inferred
   * by Compute Optimizer. Compute Optimizer can infer if one of the following applications might be
   * running on the instances: AmazonEmr - Infers that Amazon EMR might be running on the instances.
   * ApacheCassandra - Infers that Apache Cassandra might be running on the instances. ApacheHadoop
   * - Infers that Apache Hadoop might be running on the instances. Memcached - Infers that
   * Memcached might be running on the instances. NGINX - Infers that NGINX might be running on the
   * instances. PostgreSql - Infers that P
   */
  inferredWorkloadTypes?: InferredWorkloadTypesAmazonEmr[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupRecommendationSchema: Schema<AutoScalingGroupRecommendation> =
  s.object<AutoScalingGroupRecommendation>(
    {
      accountId: s.optional(s.string()),
      autoScalingGroupArn: s.optional(s.string()),
      autoScalingGroupName: s.optional(s.string()),
      finding: s.optional(s.lazy(() => findingSchema)),
      utilizationMetrics: s.optional(s.array(s.lazy(() => utilizationMetricSchema))),
      lookBackPeriodInDays: s.optional(s.float64()),
      currentConfiguration: s.optional(s.lazy(() => autoScalingGroupConfigurationSchema)),
      currentInstanceGpuInfo: s.optional(s.lazy(() => gpuInfoSchema)),
      recommendationOptions: s.optional(s.array(s.lazy(() => autoScalingGroupRecommendationOptionSchema))),
      lastRefreshTimestamp: s.optional(s.dateTime()),
      currentPerformanceRisk: s.optional(s.lazy(() => currentPerformanceRiskSchema)),
      effectiveRecommendationPreferences: s.optional(s.lazy(() => effectiveRecommendationPreferencesSchema)),
      inferredWorkloadTypes: s.optional(s.array(s.lazy(() => inferredWorkloadTypesAmazonEmrSchema))),
    },
    { additionalProperties: s.json() },
  );
