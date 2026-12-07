import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DestinationSchema, type S3Destination } from "./s3-destination.js";

export type ExportDestination = {
  s3?: S3Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportDestinationSchema: Schema<ExportDestination> = s.object<ExportDestination>(
  {
    s3: s.optional(s.lazy(() => s3DestinationSchema)),
  },
  { additionalProperties: s.json() },
);
