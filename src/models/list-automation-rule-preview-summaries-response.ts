import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previewResultSummarySchema, type PreviewResultSummary } from "./preview-result-summary.js";

export type ListAutomationRulePreviewSummariesResponse = {
  /** The list of automation rule preview summaries that match the specified criteria. */
  previewResultSummaries?: PreviewResultSummary[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationRulePreviewSummariesResponseSchema: Schema<ListAutomationRulePreviewSummariesResponse> =
  s.object<ListAutomationRulePreviewSummariesResponse>(
    {
      previewResultSummaries: s.optional(s.array(s.lazy(() => previewResultSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
