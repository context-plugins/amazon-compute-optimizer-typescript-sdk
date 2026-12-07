import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DestinationSchema, type S3Destination } from "./s3-destination.js";

export type ExportRdsDatabaseRecommendationsResponse = {
  /**
   * The identification number of the export job. To view the status of an export job, use the
   * DescribeRecommendationExportJobs action and specify the job ID.
   */
  jobId?: string;
  s3Destination?: S3Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportRdsDatabaseRecommendationsResponseSchema: Schema<ExportRdsDatabaseRecommendationsResponse> =
  s.object<ExportRdsDatabaseRecommendationsResponse>(
    {
      jobId: s.optional(s.string()),
      s3Destination: s.optional(s.lazy(() => s3DestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
