import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEcsServiceRecommendationProjectedMetrics = {
  ComputeOptimizerServiceGetEcsServiceRecommendationProjectedMetrics:
    "ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics",
} as const;
export type XAmzTargetGetEcsServiceRecommendationProjectedMetrics =
  | (typeof XAmzTargetGetEcsServiceRecommendationProjectedMetrics)[keyof typeof XAmzTargetGetEcsServiceRecommendationProjectedMetrics]
  | (string & {});

export const xAmzTargetGetEcsServiceRecommendationProjectedMetricsSchema: EnumSchema<XAmzTargetGetEcsServiceRecommendationProjectedMetrics> =
  s.enumOf<XAmzTargetGetEcsServiceRecommendationProjectedMetrics>(
    XAmzTargetGetEcsServiceRecommendationProjectedMetrics,
  );
