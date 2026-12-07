import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the activation status of the enhanced infrastructure metrics preference. A status of
 * Active confirms that the preference is applied in the latest recommendation refresh, and a status
 * of Inactive confirms that it's not yet applied to recommendations. For more information, see
 * Enhanced infrastructure metrics in the Compute Optimizer User Guide.
 */
export const EnhancedInfrastructureMetrics = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type EnhancedInfrastructureMetrics =
  | (typeof EnhancedInfrastructureMetrics)[keyof typeof EnhancedInfrastructureMetrics]
  | (string & {});

export const enhancedInfrastructureMetricsSchema: EnumSchema<EnhancedInfrastructureMetrics> =
  s.enumOf<EnhancedInfrastructureMetrics>(EnhancedInfrastructureMetrics);
