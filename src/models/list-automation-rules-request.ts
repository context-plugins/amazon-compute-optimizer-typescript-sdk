import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acoAutomationFilterSchema, type AcoAutomationFilter } from "./aco-automation-filter.js";

export type ListAutomationRulesRequest = {
  /** The filters to apply to the list of automation rules. */
  filters?: AcoAutomationFilter[];
  /**
   * The maximum number of automation rules to return in a single response. Valid range is 1-1000.
   */
  maxResults?: number;
  /**
   * A token used for pagination to retrieve the next set of results when the response is truncated.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationRulesRequestSchema: Schema<ListAutomationRulesRequest> =
  s.object<ListAutomationRulesRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => acoAutomationFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
