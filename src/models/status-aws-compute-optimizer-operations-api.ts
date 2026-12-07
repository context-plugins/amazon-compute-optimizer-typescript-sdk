import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current enrollment status. */
export const StatusAwsComputeOptimizerOperationsApi = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type StatusAwsComputeOptimizerOperationsApi =
  | (typeof StatusAwsComputeOptimizerOperationsApi)[keyof typeof StatusAwsComputeOptimizerOperationsApi]
  | (string & {});

export const statusAwsComputeOptimizerOperationsApiSchema: EnumSchema<StatusAwsComputeOptimizerOperationsApi> =
  s.enumOf<StatusAwsComputeOptimizerOperationsApi>(StatusAwsComputeOptimizerOperationsApi);
