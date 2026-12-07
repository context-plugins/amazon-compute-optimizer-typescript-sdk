import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification of the Auto Scaling group. Findings for Auto Scaling groups include:
 * NotOptimized —An Auto Scaling group is considered not optimized when Compute Optimizer identifies
 * a recommendation that can provide better performance for your workload. Optimized —An Auto
 * Scaling group is considered optimized when Compute Optimizer determines that the group is
 * correctly provisioned to run your workload based on the chosen instance type. For optimized
 * resources, Compute Optimizer might recommend a new generation instance type.
 */
export const Finding = {
  Underprovisioned: "Underprovisioned",
  Overprovisioned: "Overprovisioned",
  Optimized: "Optimized",
  NotOptimized: "NotOptimized",
} as const;
export type Finding = (typeof Finding)[keyof typeof Finding] | (string & {});

export const findingSchema: EnumSchema<Finding> = s.enumOf<Finding>(Finding);
