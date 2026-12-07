import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the source for calculating the savings opportunity for Amazon ECS services. */
export const SourceEcsSavingsEstimationMode = {
  PublicPricing: "PublicPricing",
  CostExplorerRightsizing: "CostExplorerRightsizing",
  CostOptimizationHub: "CostOptimizationHub",
} as const;
export type SourceEcsSavingsEstimationMode =
  | (typeof SourceEcsSavingsEstimationMode)[keyof typeof SourceEcsSavingsEstimationMode]
  | (string & {});

export const sourceEcsSavingsEstimationModeSchema: EnumSchema<SourceEcsSavingsEstimationMode> =
  s.enumOf<SourceEcsSavingsEstimationMode>(SourceEcsSavingsEstimationMode);
