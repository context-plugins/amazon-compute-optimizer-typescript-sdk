import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupConfigurationSchema,
  type AutoScalingGroupConfiguration,
} from "./auto-scaling-group-configuration.js";
import {
  autoScalingGroupSavingsOpportunityAfterDiscountsSchema,
  type AutoScalingGroupSavingsOpportunityAfterDiscounts,
} from "./auto-scaling-group-savings-opportunity-after-discounts.js";
import { gpuInfoSchema, type GpuInfo } from "./gpu-info.js";
import { migrationEffortSchema, type MigrationEffort } from "./migration-effort.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";
import { utilizationMetricSchema, type UtilizationMetric } from "./utilization-metric.js";

export type AutoScalingGroupRecommendationOption = {
  configuration?: AutoScalingGroupConfiguration;
  instanceGpuInfo?: GpuInfo;
  /**
   * An array of objects that describe the projected utilization metrics of the Auto Scaling group
   * recommendation option. The Cpu and Memory metrics are the only projected utilization metrics
   * returned. Additionally, the Memory metric is returned only for resources that have the unified
   * CloudWatch agent installed on them. For more information, see Enabling Memory Utilization with
   * the CloudWatch Agent.
   */
  projectedUtilizationMetrics?: UtilizationMetric[];
  /**
   * The performance risk of the Auto Scaling group configuration recommendation. Performance risk
   * indicates the likelihood of the recommended instance type not meeting the resource needs of
   * your workload. Compute Optimizer calculates an individual performance risk score for each
   * specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS,
   * disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the
   * recommended instance is calculated as the maximum performance risk score across the analyzed
   * resource specifications. The value ranges from
   */
  performanceRisk?: number;
  /**
   * The rank of the Auto Scaling group recommendation option. The top recommendation option is
   * ranked as 1.
   */
  rank?: number;
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: AutoScalingGroupSavingsOpportunityAfterDiscounts;
  /**
   * The level of effort required to migrate from the current instance type to the recommended
   * instance type. For example, the migration effort is Low if Amazon EMR is the inferred workload
   * type and an Amazon Web Services Graviton instance type is recommended. The migration effort is
   * Medium if a workload type couldn't be inferred but an Amazon Web Services Graviton instance
   * type is recommended. The migration effort is VeryLow if both the current and recommended
   * instance types are of the same CPU architecture.
   */
  migrationEffort?: MigrationEffort;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupRecommendationOptionSchema: Schema<AutoScalingGroupRecommendationOption> =
  s.object<AutoScalingGroupRecommendationOption>(
    {
      configuration: s.optional(s.lazy(() => autoScalingGroupConfigurationSchema)),
      instanceGpuInfo: s.optional(s.lazy(() => gpuInfoSchema)),
      projectedUtilizationMetrics: s.optional(s.array(s.lazy(() => utilizationMetricSchema))),
      performanceRisk: s.optional(s.float64()),
      rank: s.optional(s.int()),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(
        s.lazy(() => autoScalingGroupSavingsOpportunityAfterDiscountsSchema),
      ),
      migrationEffort: s.optional(s.lazy(() => migrationEffortSchema)),
    },
    { additionalProperties: s.json() },
  );
