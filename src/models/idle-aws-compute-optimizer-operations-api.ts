import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This indicates if the DB instance is idle or not. */
export const IdleAwsComputeOptimizerOperationsApi = {
  True: "True",
  False: "False",
} as const;
export type IdleAwsComputeOptimizerOperationsApi =
  | (typeof IdleAwsComputeOptimizerOperationsApi)[keyof typeof IdleAwsComputeOptimizerOperationsApi]
  | (string & {});

export const idleAwsComputeOptimizerOperationsApiSchema: EnumSchema<IdleAwsComputeOptimizerOperationsApi> =
  s.enumOf<IdleAwsComputeOptimizerOperationsApi>(IdleAwsComputeOptimizerOperationsApi);
