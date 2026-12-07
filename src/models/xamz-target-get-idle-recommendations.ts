import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIdleRecommendations = {
  ComputeOptimizerServiceGetIdleRecommendations: "ComputeOptimizerService.GetIdleRecommendations",
} as const;
export type XAmzTargetGetIdleRecommendations =
  | (typeof XAmzTargetGetIdleRecommendations)[keyof typeof XAmzTargetGetIdleRecommendations]
  | (string & {});

export const xAmzTargetGetIdleRecommendationsSchema: EnumSchema<XAmzTargetGetIdleRecommendations> =
  s.enumOf<XAmzTargetGetIdleRecommendations>(XAmzTargetGetIdleRecommendations);
