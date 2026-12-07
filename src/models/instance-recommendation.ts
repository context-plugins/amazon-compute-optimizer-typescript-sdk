import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentPerformanceRiskInstanceRecommendationSchema,
  type CurrentPerformanceRiskInstanceRecommendation,
} from "./current-performance-risk-instance-recommendation.js";
import {
  effectiveRecommendationPreferencesSchema,
  type EffectiveRecommendationPreferences,
} from "./effective-recommendation-preferences.js";
import { externalMetricStatusSchema, type ExternalMetricStatus } from "./external-metric-status.js";
import {
  findingInstanceRecommendationSchema,
  type FindingInstanceRecommendation,
} from "./finding-instance-recommendation.js";
import {
  findingReasonCodeInstanceRecommendationSchema,
  type FindingReasonCodeInstanceRecommendation,
} from "./finding-reason-code-instance-recommendation.js";
import { gpuInfoSchema, type GpuInfo } from "./gpu-info.js";
import { idleSchema, type Idle } from "./idle.js";
import {
  inferredWorkloadTypesAmazonEmrSchema,
  type InferredWorkloadTypesAmazonEmr,
} from "./inferred-workload-types-amazon-emr.js";
import {
  instanceRecommendationOptionSchema,
  type InstanceRecommendationOption,
} from "./instance-recommendation-option.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";
import { recommendationSourceSchema, type RecommendationSource } from "./recommendation-source.js";
import { tagSchema, type Tag } from "./tag.js";
import { utilizationMetricSchema, type UtilizationMetric } from "./utilization-metric.js";

export type InstanceRecommendation = {
  /** The Amazon Resource Name (ARN) of the current instance. */
  instanceArn?: string;
  /** The Amazon Web Services account ID of the instance. */
  accountId?: string;
  /** The name of the current instance. */
  instanceName?: string;
  /** The instance type of the current instance. */
  currentInstanceType?: string;
  /**
   * The finding classification of the instance. Findings for instances include: Underprovisioned
   * —An instance is considered under-provisioned when at least one specification of your instance,
   * such as CPU, memory, or network, does not meet the performance requirements of your workload.
   * Under-provisioned instances may lead to poor application performance. Overprovisioned —An
   * instance is considered over-provisioned when at least one specification of your instance, such
   * as CPU, memory, or network, can be sized down while still meeting the performance requirements
   * of your workload, and no specification
   */
  finding?: FindingInstanceRecommendation;
  /**
   * The reason for the finding classification of the instance. Finding reason codes for instances
   * include: CPUOverprovisioned — The instance’s CPU configuration can be sized down while still
   * meeting the performance requirements of your workload. This is identified by analyzing the
   * CPUUtilization metric of the current instance during the look-back period. CPUUnderprovisioned
   * — The instance’s CPU configuration doesn't meet the performance requirements of your workload
   * and there is an alternative instance type that provides better CPU performance. This is
   * identified by analyzing the CPUUtilization me
   */
  findingReasonCodes?: FindingReasonCodeInstanceRecommendation[];
  /** An array of objects that describe the utilization metrics of the instance. */
  utilizationMetrics?: UtilizationMetric[];
  /** The number of days for which utilization metrics were analyzed for the instance. */
  lookBackPeriodInDays?: number;
  /** An array of objects that describe the recommendation options for the instance. */
  recommendationOptions?: InstanceRecommendationOption[];
  /** An array of objects that describe the source resource of the recommendation. */
  recommendationSources?: RecommendationSource[];
  /** The timestamp of when the instance recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /**
   * The risk of the current instance not meeting the performance needs of its workloads. The higher
   * the risk, the more likely the current instance cannot meet the performance requirements of its
   * workload.
   */
  currentPerformanceRisk?: CurrentPerformanceRiskInstanceRecommendation;
  effectiveRecommendationPreferences?: EffectiveRecommendationPreferences;
  /**
   * The applications that might be running on the instance as inferred by Compute Optimizer.
   * Compute Optimizer can infer if one of the following applications might be running on the
   * instance: AmazonEmr - Infers that Amazon EMR might be running on the instance. ApacheCassandra
   * - Infers that Apache Cassandra might be running on the instance. ApacheHadoop - Infers that
   * Apache Hadoop might be running on the instance. Memcached - Infers that Memcached might be
   * running on the instance. NGINX - Infers that NGINX might be running on the instance. PostgreSql
   * - Infers that PostgreSQL might be running on the
   */
  inferredWorkloadTypes?: InferredWorkloadTypesAmazonEmr[];
  /** The state of the instance when the recommendation was generated. */
  instanceState?: InstanceState;
  /** A list of tags assigned to your Amazon EC2 instance recommendations. */
  tags?: Tag[];
  externalMetricStatus?: ExternalMetricStatus;
  currentInstanceGpuInfo?: GpuInfo;
  /** Describes if an Amazon EC2 instance is idle. */
  idle?: Idle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRecommendationSchema: Schema<InstanceRecommendation> = s.object<InstanceRecommendation>(
  {
    instanceArn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    instanceName: s.optional(s.string()),
    currentInstanceType: s.optional(s.string()),
    finding: s.optional(s.lazy(() => findingInstanceRecommendationSchema)),
    findingReasonCodes: s.optional(s.array(s.lazy(() => findingReasonCodeInstanceRecommendationSchema))),
    utilizationMetrics: s.optional(s.array(s.lazy(() => utilizationMetricSchema))),
    lookBackPeriodInDays: s.optional(s.float64()),
    recommendationOptions: s.optional(s.array(s.lazy(() => instanceRecommendationOptionSchema))),
    recommendationSources: s.optional(s.array(s.lazy(() => recommendationSourceSchema))),
    lastRefreshTimestamp: s.optional(s.dateTime()),
    currentPerformanceRisk: s.optional(s.lazy(() => currentPerformanceRiskInstanceRecommendationSchema)),
    effectiveRecommendationPreferences: s.optional(s.lazy(() => effectiveRecommendationPreferencesSchema)),
    inferredWorkloadTypes: s.optional(s.array(s.lazy(() => inferredWorkloadTypesAmazonEmrSchema))),
    instanceState: s.optional(s.lazy(() => instanceStateSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    externalMetricStatus: s.optional(s.lazy(() => externalMetricStatusSchema)),
    currentInstanceGpuInfo: s.optional(s.lazy(() => gpuInfoSchema)),
    idle: s.optional(s.lazy(() => idleSchema)),
  },
  { additionalProperties: s.json() },
);
