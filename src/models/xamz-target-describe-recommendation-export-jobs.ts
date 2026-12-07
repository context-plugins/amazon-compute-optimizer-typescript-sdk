import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRecommendationExportJobs = {
  ComputeOptimizerServiceDescribeRecommendationExportJobs:
    "ComputeOptimizerService.DescribeRecommendationExportJobs",
} as const;
export type XAmzTargetDescribeRecommendationExportJobs =
  | (typeof XAmzTargetDescribeRecommendationExportJobs)[keyof typeof XAmzTargetDescribeRecommendationExportJobs]
  | (string & {});

export const xAmzTargetDescribeRecommendationExportJobsSchema: EnumSchema<XAmzTargetDescribeRecommendationExportJobs> =
  s.enumOf<XAmzTargetDescribeRecommendationExportJobs>(XAmzTargetDescribeRecommendationExportJobs);
