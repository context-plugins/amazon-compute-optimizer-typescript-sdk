import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gpuSchema, type Gpu } from "./gpu.js";

export type GpuInfo = {
  /** Describes the GPU accelerators for the instance type. */
  gpus?: Gpu[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gpuInfoSchema: Schema<GpuInfo> = s.object<GpuInfo>(
  {
    gpus: s.optional(s.array(s.lazy(() => gpuSchema))),
  },
  { additionalProperties: s.json() },
);
