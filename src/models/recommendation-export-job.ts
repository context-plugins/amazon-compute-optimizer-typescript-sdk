import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportDestinationSchema, type ExportDestination } from "./export-destination.js";
import {
  resourceTypeRecommendationExportJobSchema,
  type ResourceTypeRecommendationExportJob,
} from "./resource-type-recommendation-export-job.js";
import {
  statusRecommendationExportJobSchema,
  type StatusRecommendationExportJob,
} from "./status-recommendation-export-job.js";

export type RecommendationExportJob = {
  /** The identification number of the export job. */
  jobId?: string;
  destination?: ExportDestination;
  /** The resource type of the exported recommendations. */
  resourceType?: ResourceTypeRecommendationExportJob;
  /** The status of the export job. */
  status?: StatusRecommendationExportJob;
  /** The timestamp of when the export job was created. */
  creationTimestamp?: Date;
  /** The timestamp of when the export job was last updated. */
  lastUpdatedTimestamp?: Date;
  /** The reason for an export job failure. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationExportJobSchema: Schema<RecommendationExportJob> =
  s.object<RecommendationExportJob>(
    {
      jobId: s.optional(s.string()),
      destination: s.optional(s.lazy(() => exportDestinationSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeRecommendationExportJobSchema)),
      status: s.optional(s.lazy(() => statusRecommendationExportJobSchema)),
      creationTimestamp: s.optional(s.dateTime()),
      lastUpdatedTimestamp: s.optional(s.dateTime()),
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
