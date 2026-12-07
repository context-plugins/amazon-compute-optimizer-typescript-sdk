import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEc2RecommendationProjectedMetrics = {
  ComputeOptimizerServiceGetEc2RecommendationProjectedMetrics:
    "ComputeOptimizerService.GetEC2RecommendationProjectedMetrics",
} as const;
export type XAmzTargetGetEc2RecommendationProjectedMetrics =
  | (typeof XAmzTargetGetEc2RecommendationProjectedMetrics)[keyof typeof XAmzTargetGetEc2RecommendationProjectedMetrics]
  | (string & {});

export const xAmzTargetGetEc2RecommendationProjectedMetricsSchema: EnumSchema<XAmzTargetGetEc2RecommendationProjectedMetrics> =
  s.enumOf<XAmzTargetGetEc2RecommendationProjectedMetrics>(XAmzTargetGetEc2RecommendationProjectedMetrics);
