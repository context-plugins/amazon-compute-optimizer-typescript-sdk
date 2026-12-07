import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DestinationSchema, type S3Destination } from "./s3-destination.js";

export type ExportAutoScalingGroupRecommendationsResponse = {
  /**
   * The identification number of the export job. Use the DescribeRecommendationExportJobs action,
   * and specify the job ID to view the status of an export job.
   */
  jobId?: string;
  s3Destination?: S3Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportAutoScalingGroupRecommendationsResponseSchema: Schema<ExportAutoScalingGroupRecommendationsResponse> =
  s.object<ExportAutoScalingGroupRecommendationsResponse>(
    {
      jobId: s.optional(s.string()),
      s3Destination: s.optional(s.lazy(() => s3DestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
