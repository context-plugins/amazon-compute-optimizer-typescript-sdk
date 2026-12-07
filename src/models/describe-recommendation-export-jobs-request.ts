import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobFilterSchema, type JobFilter } from "./job-filter.js";

export type DescribeRecommendationExportJobsRequest = {
  /**
   * The identification numbers of the export jobs to return. An export job ID is returned when you
   * create an export using the ExportAutoScalingGroupRecommendations or
   * ExportEC2InstanceRecommendations actions. All export jobs created in the last seven days are
   * returned if this parameter is omitted.
   */
  jobIds?: string[];
  /** An array of objects to specify a filter that returns a more specific list of export jobs. */
  filters?: JobFilter[];
  /** The token to advance to the next page of export jobs. */
  nextToken?: string;
  /**
   * The maximum number of export jobs to return with a single request. To retrieve the remaining
   * results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRecommendationExportJobsRequestSchema: Schema<DescribeRecommendationExportJobsRequest> =
  s.object<DescribeRecommendationExportJobsRequest>(
    {
      jobIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => jobFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
