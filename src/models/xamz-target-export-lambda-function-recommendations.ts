import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportLambdaFunctionRecommendations = {
  ComputeOptimizerServiceExportLambdaFunctionRecommendations:
    "ComputeOptimizerService.ExportLambdaFunctionRecommendations",
} as const;
export type XAmzTargetExportLambdaFunctionRecommendations =
  | (typeof XAmzTargetExportLambdaFunctionRecommendations)[keyof typeof XAmzTargetExportLambdaFunctionRecommendations]
  | (string & {});

export const xAmzTargetExportLambdaFunctionRecommendationsSchema: EnumSchema<XAmzTargetExportLambdaFunctionRecommendations> =
  s.enumOf<XAmzTargetExportLambdaFunctionRecommendations>(XAmzTargetExportLambdaFunctionRecommendations);
