import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DestinationConfig = {
  /** The name of the Amazon S3 bucket to use as the destination for an export job. */
  bucket?: string;
  /** The Amazon S3 bucket prefix for an export job. */
  keyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationConfigSchema: Schema<S3DestinationConfig> = s.object<S3DestinationConfig>(
  {
    bucket: s.optional(s.string()),
    keyPrefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
