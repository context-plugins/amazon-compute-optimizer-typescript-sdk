import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the source for calculating the savings opportunity for Amazon EBS volumes. */
export const SourceEbsSavingsEstimationMode = {
  PublicPricing: "PublicPricing",
  CostExplorerRightsizing: "CostExplorerRightsizing",
  CostOptimizationHub: "CostOptimizationHub",
} as const;
export type SourceEbsSavingsEstimationMode =
  | (typeof SourceEbsSavingsEstimationMode)[keyof typeof SourceEbsSavingsEstimationMode]
  | (string & {});

export const sourceEbsSavingsEstimationModeSchema: EnumSchema<SourceEbsSavingsEstimationMode> =
  s.enumOf<SourceEbsSavingsEstimationMode>(SourceEbsSavingsEstimationMode);
