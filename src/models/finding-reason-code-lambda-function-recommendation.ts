import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FindingReasonCodeLambdaFunctionRecommendation = {
  MemoryOverprovisioned: "MemoryOverprovisioned",
  MemoryUnderprovisioned: "MemoryUnderprovisioned",
  InsufficientData: "InsufficientData",
  Inconclusive: "Inconclusive",
} as const;
export type FindingReasonCodeLambdaFunctionRecommendation =
  | (typeof FindingReasonCodeLambdaFunctionRecommendation)[keyof typeof FindingReasonCodeLambdaFunctionRecommendation]
  | (string & {});

export const findingReasonCodeLambdaFunctionRecommendationSchema: EnumSchema<FindingReasonCodeLambdaFunctionRecommendation> =
  s.enumOf<FindingReasonCodeLambdaFunctionRecommendation>(FindingReasonCodeLambdaFunctionRecommendation);
