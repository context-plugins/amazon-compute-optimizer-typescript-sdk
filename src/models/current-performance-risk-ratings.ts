import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CurrentPerformanceRiskRatings = {
  /** A count of the applicable resource types with a high performance risk rating. */
  high?: number;
  /** A count of the applicable resource types with a medium performance risk rating. */
  medium?: number;
  /** A count of the applicable resource types with a low performance risk rating. */
  low?: number;
  /** A count of the applicable resource types with a very low performance risk rating. */
  veryLow?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentPerformanceRiskRatingsSchema: Schema<CurrentPerformanceRiskRatings> =
  s.object<CurrentPerformanceRiskRatings>(
    {
      high: s.optional(s.int()),
      medium: s.optional(s.int()),
      low: s.optional(s.int()),
      veryLow: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
