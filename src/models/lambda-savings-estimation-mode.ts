import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceLambdaSavingsEstimationModeSchema,
  type SourceLambdaSavingsEstimationMode,
} from "./source-lambda-savings-estimation-mode.js";

export type LambdaSavingsEstimationMode = {
  /** Describes the source for calculation of savings opportunity for Lambda functions. */
  source?: SourceLambdaSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaSavingsEstimationModeSchema: Schema<LambdaSavingsEstimationMode> =
  s.object<LambdaSavingsEstimationMode>(
    {
      source: s.optional(s.lazy(() => sourceLambdaSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
