import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportEcsServiceRecommendations = {
  ComputeOptimizerServiceExportEcsServiceRecommendations:
    "ComputeOptimizerService.ExportECSServiceRecommendations",
} as const;
export type XAmzTargetExportEcsServiceRecommendations =
  | (typeof XAmzTargetExportEcsServiceRecommendations)[keyof typeof XAmzTargetExportEcsServiceRecommendations]
  | (string & {});

export const xAmzTargetExportEcsServiceRecommendationsSchema: EnumSchema<XAmzTargetExportEcsServiceRecommendations> =
  s.enumOf<XAmzTargetExportEcsServiceRecommendations>(XAmzTargetExportEcsServiceRecommendations);
