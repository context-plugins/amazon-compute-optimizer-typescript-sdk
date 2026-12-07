import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification of the instance. Findings for instances include: Underprovisioned —An
 * instance is considered under-provisioned when at least one specification of your instance, such
 * as CPU, memory, or network, does not meet the performance requirements of your workload.
 * Under-provisioned instances may lead to poor application performance. Overprovisioned —An
 * instance is considered over-provisioned when at least one specification of your instance, such as
 * CPU, memory, or network, can be sized down while still meeting the performance requirements of
 * your workload, and no specification
 */
export const FindingInstanceRecommendation = {
  Underprovisioned: "Underprovisioned",
  Overprovisioned: "Overprovisioned",
  Optimized: "Optimized",
  NotOptimized: "NotOptimized",
} as const;
export type FindingInstanceRecommendation =
  | (typeof FindingInstanceRecommendation)[keyof typeof FindingInstanceRecommendation]
  | (string & {});

export const findingInstanceRecommendationSchema: EnumSchema<FindingInstanceRecommendation> =
  s.enumOf<FindingInstanceRecommendation>(FindingInstanceRecommendation);
