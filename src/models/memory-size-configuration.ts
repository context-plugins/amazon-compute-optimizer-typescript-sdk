import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemorySizeConfiguration = {
  /** The amount of memory in the container. */
  memory?: number;
  /** The limit of memory reserve for the container. */
  memoryReservation?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memorySizeConfigurationSchema: Schema<MemorySizeConfiguration> =
  s.object<MemorySizeConfiguration>(
    {
      memory: s.optional(s.int()),
      memoryReservation: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
