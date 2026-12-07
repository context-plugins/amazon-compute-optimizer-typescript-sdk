import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification of Amazon RDS DB instance storage. For more information about finding
 * classifications, see Finding classifications for Aurora and RDS databases in the Compute
 * Optimizer User Guide.
 */
export const StorageFinding = {
  Optimized: "Optimized",
  Underprovisioned: "Underprovisioned",
  Overprovisioned: "Overprovisioned",
  NotOptimized: "NotOptimized",
} as const;
export type StorageFinding = (typeof StorageFinding)[keyof typeof StorageFinding] | (string & {});

export const storageFindingSchema: EnumSchema<StorageFinding> = s.enumOf<StorageFinding>(StorageFinding);
