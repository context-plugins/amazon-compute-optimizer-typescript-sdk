import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of days the utilization metrics of the DB instance are analyzed. */
export const LookBackPeriodAwsComputeOptimizerOperationsApi = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriodAwsComputeOptimizerOperationsApi =
  | (typeof LookBackPeriodAwsComputeOptimizerOperationsApi)[keyof typeof LookBackPeriodAwsComputeOptimizerOperationsApi]
  | (string & {});

export const lookBackPeriodAwsComputeOptimizerOperationsApiSchema: EnumSchema<LookBackPeriodAwsComputeOptimizerOperationsApi> =
  s.enumOf<LookBackPeriodAwsComputeOptimizerOperationsApi>(LookBackPeriodAwsComputeOptimizerOperationsApi);
