import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceEbsSavingsEstimationModeSchema,
  type SourceEbsSavingsEstimationMode,
} from "./source-ebs-savings-estimation-mode.js";

export type EbsSavingsEstimationMode = {
  /** Describes the source for calculating the savings opportunity for Amazon EBS volumes. */
  source?: SourceEbsSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsSavingsEstimationModeSchema: Schema<EbsSavingsEstimationMode> =
  s.object<EbsSavingsEstimationMode>(
    {
      source: s.optional(s.lazy(() => sourceEbsSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
