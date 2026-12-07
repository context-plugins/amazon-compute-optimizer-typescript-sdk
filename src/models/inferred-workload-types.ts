import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the activation status of the inferred workload types preference. A status of Active
 * confirms that the preference is applied in the latest recommendation refresh. A status of
 * Inactive confirms that it's not yet applied to recommendations.
 */
export const InferredWorkloadTypes = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type InferredWorkloadTypes =
  | (typeof InferredWorkloadTypes)[keyof typeof InferredWorkloadTypes]
  | (string & {});

export const inferredWorkloadTypesSchema: EnumSchema<InferredWorkloadTypes> =
  s.enumOf<InferredWorkloadTypes>(InferredWorkloadTypes);
