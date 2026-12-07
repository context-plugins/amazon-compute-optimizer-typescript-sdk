import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action being recommended. */
export const RecommendedActionTypeRecommendedAction = {
  SnapshotAndDeleteUnattachedEbsVolume: "SnapshotAndDeleteUnattachedEbsVolume",
  UpgradeEbsVolumeType: "UpgradeEbsVolumeType",
} as const;
export type RecommendedActionTypeRecommendedAction =
  | (typeof RecommendedActionTypeRecommendedAction)[keyof typeof RecommendedActionTypeRecommendedAction]
  | (string & {});

export const recommendedActionTypeRecommendedActionSchema: EnumSchema<RecommendedActionTypeRecommendedAction> =
  s.enumOf<RecommendedActionTypeRecommendedAction>(RecommendedActionTypeRecommendedAction);
