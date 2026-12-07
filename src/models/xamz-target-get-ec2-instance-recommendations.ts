import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEc2InstanceRecommendations = {
  ComputeOptimizerServiceGetEc2InstanceRecommendations:
    "ComputeOptimizerService.GetEC2InstanceRecommendations",
} as const;
export type XAmzTargetGetEc2InstanceRecommendations =
  | (typeof XAmzTargetGetEc2InstanceRecommendations)[keyof typeof XAmzTargetGetEc2InstanceRecommendations]
  | (string & {});

export const xAmzTargetGetEc2InstanceRecommendationsSchema: EnumSchema<XAmzTargetGetEc2InstanceRecommendations> =
  s.enumOf<XAmzTargetGetEc2InstanceRecommendations>(XAmzTargetGetEc2InstanceRecommendations);
