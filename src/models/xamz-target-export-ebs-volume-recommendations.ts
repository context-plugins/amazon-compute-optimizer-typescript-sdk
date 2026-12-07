import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportEbsVolumeRecommendations = {
  ComputeOptimizerServiceExportEbsVolumeRecommendations:
    "ComputeOptimizerService.ExportEBSVolumeRecommendations",
} as const;
export type XAmzTargetExportEbsVolumeRecommendations =
  | (typeof XAmzTargetExportEbsVolumeRecommendations)[keyof typeof XAmzTargetExportEbsVolumeRecommendations]
  | (string & {});

export const xAmzTargetExportEbsVolumeRecommendationsSchema: EnumSchema<XAmzTargetExportEbsVolumeRecommendations> =
  s.enumOf<XAmzTargetExportEbsVolumeRecommendations>(XAmzTargetExportEbsVolumeRecommendations);
