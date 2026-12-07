import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRdsDatabaseRecommendations = {
  ComputeOptimizerServiceGetRdsDatabaseRecommendations:
    "ComputeOptimizerService.GetRDSDatabaseRecommendations",
} as const;
export type XAmzTargetGetRdsDatabaseRecommendations =
  | (typeof XAmzTargetGetRdsDatabaseRecommendations)[keyof typeof XAmzTargetGetRdsDatabaseRecommendations]
  | (string & {});

export const xAmzTargetGetRdsDatabaseRecommendationsSchema: EnumSchema<XAmzTargetGetRdsDatabaseRecommendations> =
  s.enumOf<XAmzTargetGetRdsDatabaseRecommendations>(XAmzTargetGetRdsDatabaseRecommendations);
