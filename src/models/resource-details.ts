import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsVolumeSchema, type EbsVolume } from "./ebs-volume.js";

/** Exactly one member is set. */
export type ResourceDetails = {
  ebsVolume?: EbsVolume;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailsSchema: Schema<ResourceDetails> = s.object<ResourceDetails>(
  {
    ebsVolume: s.optional(s.lazy(() => ebsVolumeSchema)),
  },
  { additionalProperties: s.json() },
);
