import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the source for calculation of savings opportunity for Lambda functions. */
export const SourceLambdaSavingsEstimationMode = {
  PublicPricing: "PublicPricing",
  CostExplorerRightsizing: "CostExplorerRightsizing",
  CostOptimizationHub: "CostOptimizationHub",
} as const;
export type SourceLambdaSavingsEstimationMode =
  | (typeof SourceLambdaSavingsEstimationMode)[keyof typeof SourceLambdaSavingsEstimationMode]
  | (string & {});

export const sourceLambdaSavingsEstimationModeSchema: EnumSchema<SourceLambdaSavingsEstimationMode> =
  s.enumOf<SourceLambdaSavingsEstimationMode>(SourceLambdaSavingsEstimationMode);
