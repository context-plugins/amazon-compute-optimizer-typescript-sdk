import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  acoAutomationEstimatedMonthlySavingsSchema,
  type AcoAutomationEstimatedMonthlySavings,
} from "./aco-automation-estimated-monthly-savings.js";

export type RecommendedActionTotal = {
  /** The total number of recommended actions in this group. */
  recommendedActionCount: number;
  estimatedMonthlySavings: AcoAutomationEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedActionTotalSchema: Schema<RecommendedActionTotal> = s.object<RecommendedActionTotal>(
  {
    recommendedActionCount: s.int(),
    estimatedMonthlySavings: acoAutomationEstimatedMonthlySavingsSchema,
  },
  { additionalProperties: s.json() },
);
