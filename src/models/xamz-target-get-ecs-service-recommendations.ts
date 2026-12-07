import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEcsServiceRecommendations = {
  ComputeOptimizerServiceGetEcsServiceRecommendations: "ComputeOptimizerService.GetECSServiceRecommendations",
} as const;
export type XAmzTargetGetEcsServiceRecommendations =
  | (typeof XAmzTargetGetEcsServiceRecommendations)[keyof typeof XAmzTargetGetEcsServiceRecommendations]
  | (string & {});

export const xAmzTargetGetEcsServiceRecommendationsSchema: EnumSchema<XAmzTargetGetEcsServiceRecommendations> =
  s.enumOf<XAmzTargetGetEcsServiceRecommendations>(XAmzTargetGetEcsServiceRecommendations);
