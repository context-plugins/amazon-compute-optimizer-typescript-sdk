import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the source for calculating the savings opportunity for Amazon EC2 instances. */
export const SourceInstanceSavingsEstimationMode = {
  PublicPricing: "PublicPricing",
  CostExplorerRightsizing: "CostExplorerRightsizing",
  CostOptimizationHub: "CostOptimizationHub",
} as const;
export type SourceInstanceSavingsEstimationMode =
  | (typeof SourceInstanceSavingsEstimationMode)[keyof typeof SourceInstanceSavingsEstimationMode]
  | (string & {});

export const sourceInstanceSavingsEstimationModeSchema: EnumSchema<SourceInstanceSavingsEstimationMode> =
  s.enumOf<SourceInstanceSavingsEstimationMode>(SourceInstanceSavingsEstimationMode);
