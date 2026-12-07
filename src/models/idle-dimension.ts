import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdleDimension = {
  /** The name of the dimension key. */
  key?: string;
  /** The value of the dimension. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleDimensionSchema: Schema<IdleDimension> = s.object<IdleDimension>(
  {
    key: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
