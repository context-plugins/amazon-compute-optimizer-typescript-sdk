import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceAwsComputeOptimizerOperationsApiSchema,
  type SourceAwsComputeOptimizerOperationsApi,
} from "./source-aws-compute-optimizer-operations-api.js";

export type RdsSavingsEstimationMode = {
  /** Describes the source for calculating the savings opportunity for DB instances. */
  source?: SourceAwsComputeOptimizerOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsSavingsEstimationModeSchema: Schema<RdsSavingsEstimationMode> =
  s.object<RdsSavingsEstimationMode>(
    {
      source: s.optional(s.lazy(() => sourceAwsComputeOptimizerOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
