import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentPerformanceRiskEcsServiceRecommendationSchema,
  type CurrentPerformanceRiskEcsServiceRecommendation,
} from "./current-performance-risk-ecs-service-recommendation.js";
import {
  ecsEffectiveRecommendationPreferencesSchema,
  type EcsEffectiveRecommendationPreferences,
} from "./ecs-effective-recommendation-preferences.js";
import {
  ecsServiceRecommendationOptionSchema,
  type EcsServiceRecommendationOption,
} from "./ecs-service-recommendation-option.js";
import {
  ecsServiceUtilizationMetricSchema,
  type EcsServiceUtilizationMetric,
} from "./ecs-service-utilization-metric.js";
import {
  findingEcsServiceRecommendationSchema,
  type FindingEcsServiceRecommendation,
} from "./finding-ecs-service-recommendation.js";
import { findingReasonCodeSchema, type FindingReasonCode } from "./finding-reason-code.js";
import { launchTypeSchema, type LaunchType } from "./launch-type.js";
import { serviceConfigurationSchema, type ServiceConfiguration } from "./service-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type EcsServiceRecommendation = {
  /**
   * The Amazon Resource Name (ARN) of the current Amazon ECS service. The following is the format
   * of the ARN: arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name
   */
  serviceArn?: string;
  /** The Amazon Web Services account ID of the Amazon ECS service. */
  accountId?: string;
  currentServiceConfiguration?: ServiceConfiguration;
  /** An array of objects that describe the utilization metrics of the Amazon ECS service. */
  utilizationMetrics?: EcsServiceUtilizationMetric[];
  /** The number of days the Amazon ECS service utilization metrics were analyzed. */
  lookbackPeriodInDays?: number;
  /**
   * The launch type the Amazon ECS service is using. Compute Optimizer only supports the Fargate
   * launch type.
   */
  launchType?: LaunchType;
  /** The timestamp of when the Amazon ECS service recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /**
   * The finding classification of an Amazon ECS service. Findings for Amazon ECS services include:
   * Underprovisioned — When Compute Optimizer detects that there’s not enough memory or CPU, an
   * Amazon ECS service is considered under-provisioned. An under-provisioned service might result
   * in poor application performance. Overprovisioned — When Compute Optimizer detects that there’s
   * excessive memory or CPU, an Amazon ECS service is considered over-provisioned. An
   * over-provisioned service might result in additional infrastructure costs. Optimized — When both
   * the CPU and memory of your Amazon ECS service
   */
  finding?: FindingEcsServiceRecommendation;
  /**
   * The reason for the finding classification of an Amazon ECS service. Finding reason codes for
   * Amazon ECS services include: CPUUnderprovisioned — The service CPU configuration can be sized
   * up to enhance the performance of your workload. This is identified by analyzing the
   * CPUUtilization metric of the current service during the look-back period. CPUOverprovisioned —
   * The service CPU configuration can be sized down while still meeting the performance
   * requirements of your workload. This is identified by analyzing the CPUUtilization metric of the
   * current service during the look-back period. MemoryUnd
   */
  findingReasonCodes?: FindingReasonCode[];
  /** An array of objects that describe the recommendation options for the Amazon ECS service. */
  serviceRecommendationOptions?: EcsServiceRecommendationOption[];
  /**
   * The risk of the current Amazon ECS service not meeting the performance needs of its workloads.
   * The higher the risk, the more likely the current service can't meet the performance
   * requirements of its workload.
   */
  currentPerformanceRisk?: CurrentPerformanceRiskEcsServiceRecommendation;
  effectiveRecommendationPreferences?: EcsEffectiveRecommendationPreferences;
  /** A list of tags assigned to your Amazon ECS service recommendations. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceRecommendationSchema: Schema<EcsServiceRecommendation> =
  s.object<EcsServiceRecommendation>(
    {
      serviceArn: s.optional(s.string()),
      accountId: s.optional(s.string()),
      currentServiceConfiguration: s.optional(s.lazy(() => serviceConfigurationSchema)),
      utilizationMetrics: s.optional(s.array(s.lazy(() => ecsServiceUtilizationMetricSchema))),
      lookbackPeriodInDays: s.optional(s.float64()),
      launchType: s.optional(s.lazy(() => launchTypeSchema)),
      lastRefreshTimestamp: s.optional(s.dateTime()),
      finding: s.optional(s.lazy(() => findingEcsServiceRecommendationSchema)),
      findingReasonCodes: s.optional(s.array(s.lazy(() => findingReasonCodeSchema))),
      serviceRecommendationOptions: s.optional(s.array(s.lazy(() => ecsServiceRecommendationOptionSchema))),
      currentPerformanceRisk: s.optional(s.lazy(() => currentPerformanceRiskEcsServiceRecommendationSchema)),
      effectiveRecommendationPreferences: s.optional(
        s.lazy(() => ecsEffectiveRecommendationPreferencesSchema),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
