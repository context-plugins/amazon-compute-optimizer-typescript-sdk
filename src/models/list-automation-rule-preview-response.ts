import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previewResultSchema, type PreviewResult } from "./preview-result.js";

export type ListAutomationRulePreviewResponse = {
  /** The list of actions that would be taken based on the specified criteria. */
  previewResults?: PreviewResult[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationRulePreviewResponseSchema: Schema<ListAutomationRulePreviewResponse> =
  s.object<ListAutomationRulePreviewResponse>(
    {
      previewResults: s.optional(s.array(s.lazy(() => previewResultSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
