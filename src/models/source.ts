import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contains the source options for external metrics preferences. */
export const Source = {
  Datadog: "Datadog",
  Dynatrace: "Dynatrace",
  NewRelic: "NewRelic",
  Instana: "Instana",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
