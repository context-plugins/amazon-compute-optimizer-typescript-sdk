import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationExportJobSchema, type RecommendationExportJob } from "./recommendation-export-job.js";

export type DescribeRecommendationExportJobsResponse = {
  /** An array of objects that describe recommendation export jobs. */
  recommendationExportJobs?: RecommendationExportJob[];
  /**
   * The token to use to advance to the next page of export jobs. This value is null when there are
   * no more pages of export jobs to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRecommendationExportJobsResponseSchema: Schema<DescribeRecommendationExportJobsResponse> =
  s.object<DescribeRecommendationExportJobsResponse>(
    {
      recommendationExportJobs: s.optional(s.array(s.lazy(() => recommendationExportJobSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
