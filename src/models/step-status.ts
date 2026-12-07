import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the step. */
export const StepStatus = {
  Ready: "Ready",
  InProgress: "InProgress",
  Complete: "Complete",
  Failed: "Failed",
} as const;
export type StepStatus = (typeof StepStatus)[keyof typeof StepStatus] | (string & {});

export const stepStatusSchema: EnumSchema<StepStatus> = s.enumOf<StepStatus>(StepStatus);
