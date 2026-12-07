import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cpuVendorArchitectureSchema, type CpuVendorArchitecture } from "./cpu-vendor-architecture.js";
import {
  enhancedInfrastructureMetricsSchema,
  type EnhancedInfrastructureMetrics,
} from "./enhanced-infrastructure-metrics.js";
import {
  lookBackPeriodAwsComputeOptimizerOperationsApiSchema,
  type LookBackPeriodAwsComputeOptimizerOperationsApi,
} from "./look-back-period-aws-compute-optimizer-operations-api.js";
import {
  rdsSavingsEstimationModeSchema,
  type RdsSavingsEstimationMode,
} from "./rds-savings-estimation-mode.js";

export type RdsEffectiveRecommendationPreferences = {
  /** Describes the CPU vendor and architecture for DB instance recommendations. */
  cpuVendorArchitectures?: CpuVendorArchitecture[];
  /**
   * Describes the activation status of the enhanced infrastructure metrics preference. A status of
   * Active confirms that the preference is applied in the latest recommendation refresh, and a
   * status of Inactive confirms that it's not yet applied to recommendations. For more information,
   * see Enhanced infrastructure metrics in the Compute Optimizer User Guide.
   */
  enhancedInfrastructureMetrics?: EnhancedInfrastructureMetrics;
  /** The number of days the utilization metrics of the DB instance are analyzed. */
  lookBackPeriod?: LookBackPeriodAwsComputeOptimizerOperationsApi;
  savingsEstimationMode?: RdsSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsEffectiveRecommendationPreferencesSchema: Schema<RdsEffectiveRecommendationPreferences> =
  s.object<RdsEffectiveRecommendationPreferences>(
    {
      cpuVendorArchitectures: s.optional(s.array(s.lazy(() => cpuVendorArchitectureSchema))),
      enhancedInfrastructureMetrics: s.optional(s.lazy(() => enhancedInfrastructureMetricsSchema)),
      lookBackPeriod: s.optional(s.lazy(() => lookBackPeriodAwsComputeOptimizerOperationsApiSchema)),
      savingsEstimationMode: s.optional(s.lazy(() => rdsSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
