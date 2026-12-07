import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEffectivePreferredResourceSchema,
  type NameEffectivePreferredResource,
} from "./name-effective-preferred-resource.js";

export type EffectivePreferredResource = {
  /** The name of the preferred resource list. */
  name?: NameEffectivePreferredResource;
  /**
   * The list of preferred resource values that you want considered as rightsizing recommendation
   * candidates.
   */
  includeList?: string[];
  /** The expanded version of your preferred resource's include list. */
  effectiveIncludeList?: string[];
  /**
   * The list of preferred resources values that you want excluded from rightsizing recommendation
   * candidates.
   */
  excludeList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectivePreferredResourceSchema: Schema<EffectivePreferredResource> =
  s.object<EffectivePreferredResource>(
    {
      name: s.optional(s.lazy(() => nameEffectivePreferredResourceSchema)),
      includeList: s.optional(s.array(s.string())),
      effectiveIncludeList: s.optional(s.array(s.string())),
      excludeList: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
