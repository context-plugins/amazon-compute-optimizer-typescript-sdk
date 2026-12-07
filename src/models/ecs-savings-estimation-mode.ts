import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceEcsSavingsEstimationModeSchema,
  type SourceEcsSavingsEstimationMode,
} from "./source-ecs-savings-estimation-mode.js";

export type EcsSavingsEstimationMode = {
  /** Describes the source for calculating the savings opportunity for Amazon ECS services. */
  source?: SourceEcsSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsSavingsEstimationModeSchema: Schema<EcsSavingsEstimationMode> =
  s.object<EcsSavingsEstimationMode>(
    {
      source: s.optional(s.lazy(() => sourceEcsSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
