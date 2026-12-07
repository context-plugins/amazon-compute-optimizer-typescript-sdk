import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification of an Amazon ECS service. Findings for Amazon ECS services include:
 * Underprovisioned — When Compute Optimizer detects that there’s not enough memory or CPU, an
 * Amazon ECS service is considered under-provisioned. An under-provisioned service might result in
 * poor application performance. Overprovisioned — When Compute Optimizer detects that there’s
 * excessive memory or CPU, an Amazon ECS service is considered over-provisioned. An
 * over-provisioned service might result in additional infrastructure costs. Optimized — When both
 * the CPU and memory of your Amazon ECS service
 */
export const FindingEcsServiceRecommendation = {
  Optimized: "Optimized",
  Underprovisioned: "Underprovisioned",
  Overprovisioned: "Overprovisioned",
} as const;
export type FindingEcsServiceRecommendation =
  | (typeof FindingEcsServiceRecommendation)[keyof typeof FindingEcsServiceRecommendation]
  | (string & {});

export const findingEcsServiceRecommendationSchema: EnumSchema<FindingEcsServiceRecommendation> =
  s.enumOf<FindingEcsServiceRecommendation>(FindingEcsServiceRecommendation);
