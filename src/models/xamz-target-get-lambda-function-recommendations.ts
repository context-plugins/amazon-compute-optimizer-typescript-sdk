import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLambdaFunctionRecommendations = {
  ComputeOptimizerServiceGetLambdaFunctionRecommendations:
    "ComputeOptimizerService.GetLambdaFunctionRecommendations",
} as const;
export type XAmzTargetGetLambdaFunctionRecommendations =
  | (typeof XAmzTargetGetLambdaFunctionRecommendations)[keyof typeof XAmzTargetGetLambdaFunctionRecommendations]
  | (string & {});

export const xAmzTargetGetLambdaFunctionRecommendationsSchema: EnumSchema<XAmzTargetGetLambdaFunctionRecommendations> =
  s.enumOf<XAmzTargetGetLambdaFunctionRecommendations>(XAmzTargetGetLambdaFunctionRecommendations);
