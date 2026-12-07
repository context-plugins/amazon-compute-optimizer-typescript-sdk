import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification of an Amazon Aurora and RDS DB instance. For more information about
 * finding classifications, see Finding classifications for Aurora and RDS databases in the Compute
 * Optimizer User Guide.
 */
export const InstanceFinding = {
  Optimized: "Optimized",
  Underprovisioned: "Underprovisioned",
  Overprovisioned: "Overprovisioned",
} as const;
export type InstanceFinding = (typeof InstanceFinding)[keyof typeof InstanceFinding] | (string & {});

export const instanceFindingSchema: EnumSchema<InstanceFinding> = s.enumOf<InstanceFinding>(InstanceFinding);
