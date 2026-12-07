import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Gpu = {
  /** The number of GPUs for the instance type. */
  gpuCount?: number;
  /** The total size of the memory for the GPU accelerators for the instance type, in MiB. */
  gpuMemorySizeInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gpuSchema: Schema<Gpu> = s.object<Gpu>(
  {
    gpuCount: s.optional(s.int()),
    gpuMemorySizeInMiB: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
