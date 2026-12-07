import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The finding classification of an idle resource. */
export const FindingAwsComputeOptimizerOperationsApi = {
  Idle: "Idle",
  Unattached: "Unattached",
  Unused: "Unused",
} as const;
export type FindingAwsComputeOptimizerOperationsApi =
  | (typeof FindingAwsComputeOptimizerOperationsApi)[keyof typeof FindingAwsComputeOptimizerOperationsApi]
  | (string & {});

export const findingAwsComputeOptimizerOperationsApiSchema: EnumSchema<FindingAwsComputeOptimizerOperationsApi> =
  s.enumOf<FindingAwsComputeOptimizerOperationsApi>(FindingAwsComputeOptimizerOperationsApi);
