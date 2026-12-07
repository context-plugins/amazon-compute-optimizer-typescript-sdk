import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecommendedActionType = {
  SnapshotAndDeleteUnattachedEbsVolume: "SnapshotAndDeleteUnattachedEbsVolume",
  UpgradeEbsVolumeType: "UpgradeEbsVolumeType",
} as const;
export type RecommendedActionType =
  | (typeof RecommendedActionType)[keyof typeof RecommendedActionType]
  | (string & {});

export const recommendedActionTypeSchema: EnumSchema<RecommendedActionType> =
  s.enumOf<RecommendedActionType>(RecommendedActionType);
