import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRecommendedActionSummaries = {
  ComputeOptimizerAutomationServiceListRecommendedActionSummaries:
    "ComputeOptimizerAutomationService.ListRecommendedActionSummaries",
} as const;
export type XAmzTargetListRecommendedActionSummaries =
  | (typeof XAmzTargetListRecommendedActionSummaries)[keyof typeof XAmzTargetListRecommendedActionSummaries]
  | (string & {});

export const xAmzTargetListRecommendedActionSummariesSchema: EnumSchema<XAmzTargetListRecommendedActionSummaries> =
  s.enumOf<XAmzTargetListRecommendedActionSummaries>(XAmzTargetListRecommendedActionSummaries);
