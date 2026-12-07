import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account enrollment status. */
export const StatusAwsComputeOptimizerAwsComputeOptimizerApi = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type StatusAwsComputeOptimizerAwsComputeOptimizerApi =
  | (typeof StatusAwsComputeOptimizerAwsComputeOptimizerApi)[keyof typeof StatusAwsComputeOptimizerAwsComputeOptimizerApi]
  | (string & {});

export const statusAwsComputeOptimizerAwsComputeOptimizerApiSchema: EnumSchema<StatusAwsComputeOptimizerAwsComputeOptimizerApi> =
  s.enumOf<StatusAwsComputeOptimizerAwsComputeOptimizerApi>(StatusAwsComputeOptimizerAwsComputeOptimizerApi);
