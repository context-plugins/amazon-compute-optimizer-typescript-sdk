import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Destination = {
  /** The name of the Amazon S3 bucket used as the destination of an export file. */
  bucket?: string;
  /**
   * The Amazon S3 bucket key of an export file. The key uniquely identifies the object, or export
   * file, in the S3 bucket.
   */
  key?: string;
  /**
   * The Amazon S3 bucket key of a metadata file. The key uniquely identifies the object, or
   * metadata file, in the S3 bucket.
   */
  metadataKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationSchema: Schema<S3Destination> = s.object<S3Destination>(
  {
    bucket: s.optional(s.string()),
    key: s.optional(s.string()),
    metadataKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
