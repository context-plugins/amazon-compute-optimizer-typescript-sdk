import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEbsVolumeRecommendations = {
  ComputeOptimizerServiceGetEbsVolumeRecommendations: "ComputeOptimizerService.GetEBSVolumeRecommendations",
} as const;
export type XAmzTargetGetEbsVolumeRecommendations =
  | (typeof XAmzTargetGetEbsVolumeRecommendations)[keyof typeof XAmzTargetGetEbsVolumeRecommendations]
  | (string & {});

export const xAmzTargetGetEbsVolumeRecommendationsSchema: EnumSchema<XAmzTargetGetEbsVolumeRecommendations> =
  s.enumOf<XAmzTargetGetEbsVolumeRecommendations>(XAmzTargetGetEbsVolumeRecommendations);
