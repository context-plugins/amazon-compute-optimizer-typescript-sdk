import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gpuInfoSchema, type GpuInfo } from "./gpu-info.js";
import {
  instanceSavingsOpportunityAfterDiscountsSchema,
  type InstanceSavingsOpportunityAfterDiscounts,
} from "./instance-savings-opportunity-after-discounts.js";
import { migrationEffortSchema, type MigrationEffort } from "./migration-effort.js";
import { platformDifferenceSchema, type PlatformDifference } from "./platform-difference.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";
import { utilizationMetricSchema, type UtilizationMetric } from "./utilization-metric.js";

export type InstanceRecommendationOption = {
  /** The instance type of the instance recommendation. */
  instanceType?: string;
  instanceGpuInfo?: GpuInfo;
  /**
   * An array of objects that describe the projected utilization metrics of the instance
   * recommendation option. The Cpu and Memory metrics are the only projected utilization metrics
   * returned. Additionally, the Memory metric is returned only for resources that have the unified
   * CloudWatch agent installed on them. For more information, see Enabling Memory Utilization with
   * the CloudWatch Agent.
   */
  projectedUtilizationMetrics?: UtilizationMetric[];
  /**
   * Describes the configuration differences between the current instance and the recommended
   * instance type. You should consider the configuration differences before migrating your
   * workloads from the current instance to the recommended instance type. The Change the instance
   * type guide for Linux and Change the instance type guide for Windows provide general guidance
   * for getting started with an instance migration. Platform differences include: Hypervisor — The
   * hypervisor of the recommended instance type is different than that of the current instance. For
   * example, the recommended instance type uses a
   */
  platformDifferences?: PlatformDifference[];
  /**
   * The performance risk of the instance recommendation option. Performance risk indicates the
   * likelihood of the recommended instance type not meeting the resource needs of your workload.
   * Compute Optimizer calculates an individual performance risk score for each specification of the
   * recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk
   * IOPS, network throughput, and network PPS. The performance risk of the recommended instance is
   * calculated as the maximum performance risk score across the analyzed resource specifications.
   * The value ranges from 0 - 4, with 0 me
   */
  performanceRisk?: number;
  /**
   * The rank of the instance recommendation option. The top recommendation option is ranked as 1.
   */
  rank?: number;
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: InstanceSavingsOpportunityAfterDiscounts;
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

export const instanceRecommendationOptionSchema: Schema<InstanceRecommendationOption> =
  s.object<InstanceRecommendationOption>(
    {
      instanceType: s.optional(s.string()),
      instanceGpuInfo: s.optional(s.lazy(() => gpuInfoSchema)),
      projectedUtilizationMetrics: s.optional(s.array(s.lazy(() => utilizationMetricSchema))),
      platformDifferences: s.optional(s.array(s.lazy(() => platformDifferenceSchema))),
      performanceRisk: s.optional(s.float64()),
      rank: s.optional(s.int()),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(
        s.lazy(() => instanceSavingsOpportunityAfterDiscountsSchema),
      ),
      migrationEffort: s.optional(s.lazy(() => migrationEffortSchema)),
    },
    { additionalProperties: s.json() },
  );
