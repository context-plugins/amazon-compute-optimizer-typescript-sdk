import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of recommended action being previewed. */
export const RecommendedActionTypePreviewResult = {
  SnapshotAndDeleteUnattachedEbsVolume: "SnapshotAndDeleteUnattachedEbsVolume",
  UpgradeEbsVolumeType: "UpgradeEbsVolumeType",
} as const;
export type RecommendedActionTypePreviewResult =
  | (typeof RecommendedActionTypePreviewResult)[keyof typeof RecommendedActionTypePreviewResult]
  | (string & {});

export const recommendedActionTypePreviewResultSchema: EnumSchema<RecommendedActionTypePreviewResult> =
  s.enumOf<RecommendedActionTypePreviewResult>(RecommendedActionTypePreviewResult);
