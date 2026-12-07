import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the source for calculating the savings opportunity for DB instances. */
export const SourceAwsComputeOptimizerOperationsApi = {
  PublicPricing: "PublicPricing",
  CostExplorerRightsizing: "CostExplorerRightsizing",
  CostOptimizationHub: "CostOptimizationHub",
} as const;
export type SourceAwsComputeOptimizerOperationsApi =
  | (typeof SourceAwsComputeOptimizerOperationsApi)[keyof typeof SourceAwsComputeOptimizerOperationsApi]
  | (string & {});

export const sourceAwsComputeOptimizerOperationsApiSchema: EnumSchema<SourceAwsComputeOptimizerOperationsApi> =
  s.enumOf<SourceAwsComputeOptimizerOperationsApi>(SourceAwsComputeOptimizerOperationsApi);
