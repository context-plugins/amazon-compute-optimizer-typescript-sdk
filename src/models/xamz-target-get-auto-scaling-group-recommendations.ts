import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAutoScalingGroupRecommendations = {
  ComputeOptimizerServiceGetAutoScalingGroupRecommendations:
    "ComputeOptimizerService.GetAutoScalingGroupRecommendations",
} as const;
export type XAmzTargetGetAutoScalingGroupRecommendations =
  | (typeof XAmzTargetGetAutoScalingGroupRecommendations)[keyof typeof XAmzTargetGetAutoScalingGroupRecommendations]
  | (string & {});

export const xAmzTargetGetAutoScalingGroupRecommendationsSchema: EnumSchema<XAmzTargetGetAutoScalingGroupRecommendations> =
  s.enumOf<XAmzTargetGetAutoScalingGroupRecommendations>(XAmzTargetGetAutoScalingGroupRecommendations);
