import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memorySizeConfigurationSchema, type MemorySizeConfiguration } from "./memory-size-configuration.js";

export type ContainerRecommendation = {
  /** The name of the container. */
  containerName?: string;
  memorySizeConfiguration?: MemorySizeConfiguration;
  /** The recommended number of CPU units reserved for the container. */
  cpu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRecommendationSchema: Schema<ContainerRecommendation> =
  s.object<ContainerRecommendation>(
    {
      containerName: s.optional(s.string()),
      memorySizeConfiguration: s.optional(s.lazy(() => memorySizeConfigurationSchema)),
      cpu: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
