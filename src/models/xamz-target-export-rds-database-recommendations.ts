import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportRdsDatabaseRecommendations = {
  ComputeOptimizerServiceExportRdsDatabaseRecommendations:
    "ComputeOptimizerService.ExportRDSDatabaseRecommendations",
} as const;
export type XAmzTargetExportRdsDatabaseRecommendations =
  | (typeof XAmzTargetExportRdsDatabaseRecommendations)[keyof typeof XAmzTargetExportRdsDatabaseRecommendations]
  | (string & {});

export const xAmzTargetExportRdsDatabaseRecommendationsSchema: EnumSchema<XAmzTargetExportRdsDatabaseRecommendations> =
  s.enumOf<XAmzTargetExportRdsDatabaseRecommendations>(XAmzTargetExportRdsDatabaseRecommendations);
