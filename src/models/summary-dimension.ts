import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SummaryDimension = {
  /** The dimension key used for categorizing summary data. */
  key: string;
  /** The specific value for this dimension key used in the summary grouping. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryDimensionSchema: Schema<SummaryDimension> = s.object<SummaryDimension>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
