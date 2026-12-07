import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceInstanceSavingsEstimationModeSchema,
  type SourceInstanceSavingsEstimationMode,
} from "./source-instance-savings-estimation-mode.js";

export type InstanceSavingsEstimationMode = {
  /** Describes the source for calculating the savings opportunity for Amazon EC2 instances. */
  source?: SourceInstanceSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSavingsEstimationModeSchema: Schema<InstanceSavingsEstimationMode> =
  s.object<InstanceSavingsEstimationMode>(
    {
      source: s.optional(s.lazy(() => sourceInstanceSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
