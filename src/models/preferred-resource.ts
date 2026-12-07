import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namePreferredResourceSchema, type NamePreferredResource } from "./name-preferred-resource.js";

export type PreferredResource = {
  /**
   * The type of preferred resource to customize. Compute Optimizer only supports the customization
   * of Ec2InstanceTypes.
   */
  name?: NamePreferredResource;
  /**
   * The preferred resource type values to include in the recommendation candidates. You can specify
   * the exact resource type value, such as m5.large, or use wild card expressions, such as m5. If
   * this isn’t specified, all supported resources are included by default. You can specify up to
   * 1000 values in this list.
   */
  includeList?: string[];
  /**
   * The preferred resource type values to exclude from the recommendation candidates. If this isn’t
   * specified, all supported resources are included by default. You can specify up to 1000 values
   * in this list.
   */
  excludeList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preferredResourceSchema: Schema<PreferredResource> = s.object<PreferredResource>(
  {
    name: s.optional(s.lazy(() => namePreferredResourceSchema)),
    includeList: s.optional(s.array(s.string())),
    excludeList: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
