import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportIdleRecommendations = {
  ComputeOptimizerServiceExportIdleRecommendations: "ComputeOptimizerService.ExportIdleRecommendations",
} as const;
export type XAmzTargetExportIdleRecommendations =
  | (typeof XAmzTargetExportIdleRecommendations)[keyof typeof XAmzTargetExportIdleRecommendations]
  | (string & {});

export const xAmzTargetExportIdleRecommendationsSchema: EnumSchema<XAmzTargetExportIdleRecommendations> =
  s.enumOf<XAmzTargetExportIdleRecommendations>(XAmzTargetExportIdleRecommendations);
