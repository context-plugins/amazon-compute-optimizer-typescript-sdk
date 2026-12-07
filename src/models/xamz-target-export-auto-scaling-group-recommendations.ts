import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportAutoScalingGroupRecommendations = {
  ComputeOptimizerServiceExportAutoScalingGroupRecommendations:
    "ComputeOptimizerService.ExportAutoScalingGroupRecommendations",
} as const;
export type XAmzTargetExportAutoScalingGroupRecommendations =
  | (typeof XAmzTargetExportAutoScalingGroupRecommendations)[keyof typeof XAmzTargetExportAutoScalingGroupRecommendations]
  | (string & {});

export const xAmzTargetExportAutoScalingGroupRecommendationsSchema: EnumSchema<XAmzTargetExportAutoScalingGroupRecommendations> =
  s.enumOf<XAmzTargetExportAutoScalingGroupRecommendations>(XAmzTargetExportAutoScalingGroupRecommendations);
