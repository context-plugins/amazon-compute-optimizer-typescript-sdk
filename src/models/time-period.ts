import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimePeriod = {
  /** The start time of the period, inclusive. Events at or after this time are included. */
  startTimeInclusive?: string;
  /** The end time of the period, exclusive. Events before this time are included. */
  endTimeExclusive?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timePeriodSchema: Schema<TimePeriod> = s.object<TimePeriod>(
  {
    startTimeInclusive: s.optional(s.string()),
    endTimeExclusive: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
