import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulePreviewTotalSchema, type RulePreviewTotal } from "./rule-preview-total.js";

export type PreviewResultSummary = {
  /** The key identifier for this preview result summary. */
  key: string;
  total: RulePreviewTotal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewResultSummarySchema: Schema<PreviewResultSummary> = s.object<PreviewResultSummary>(
  {
    key: s.string(),
    total: rulePreviewTotalSchema,
  },
  { additionalProperties: s.json() },
);
