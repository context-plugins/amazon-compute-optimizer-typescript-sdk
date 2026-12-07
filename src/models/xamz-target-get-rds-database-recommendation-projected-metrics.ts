import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics = {
  ComputeOptimizerServiceGetRdsDatabaseRecommendationProjectedMetrics:
    "ComputeOptimizerService.GetRDSDatabaseRecommendationProjectedMetrics",
} as const;
export type XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics =
  | (typeof XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics)[keyof typeof XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics]
  | (string & {});

export const xAmzTargetGetRdsDatabaseRecommendationProjectedMetricsSchema: EnumSchema<XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics> =
  s.enumOf<XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics>(
    XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics,
  );
