import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acoAutomationTagSchema, type AcoAutomationTag } from "./aco-automation-tag.js";

export type ListTagsForResourceResponse = {
  /** The list of tags associated with the specified resource. */
  tags?: AcoAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => acoAutomationTagSchema))),
    },
    { additionalProperties: s.json() },
  );
