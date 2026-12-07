import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cpuVendorArchitectureSchema, type CpuVendorArchitecture } from "./cpu-vendor-architecture.js";

export type RecommendationPreferences = {
  /**
   * Specifies the CPU vendor and architecture for Amazon EC2 instance and Auto Scaling group
   * recommendations. For example, when you specify AWS_ARM64 with: A GetEC2InstanceRecommendations
   * or GetAutoScalingGroupRecommendations request, Compute Optimizer returns recommendations that
   * consist of Graviton instance types only. A GetEC2RecommendationProjectedMetrics request,
   * Compute Optimizer returns projected utilization metrics for Graviton instance type
   * recommendations only. A ExportEC2InstanceRecommendations or
   * ExportAutoScalingGroupRecommendations request, Compute Optimizer exports recommendations t
   */
  cpuVendorArchitectures?: CpuVendorArchitecture[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationPreferencesSchema: Schema<RecommendationPreferences> =
  s.object<RecommendationPreferences>(
    {
      cpuVendorArchitectures: s.optional(s.array(s.lazy(() => cpuVendorArchitectureSchema))),
    },
    { additionalProperties: s.json() },
  );
