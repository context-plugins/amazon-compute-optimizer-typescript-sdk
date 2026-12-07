import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of step. */
export const StepType = {
  CreateEbsSnapshot: "CreateEbsSnapshot",
  DeleteEbsVolume: "DeleteEbsVolume",
  ModifyEbsVolume: "ModifyEbsVolume",
  CreateEbsVolume: "CreateEbsVolume",
} as const;
export type StepType = (typeof StepType)[keyof typeof StepType] | (string & {});

export const stepTypeSchema: EnumSchema<StepType> = s.enumOf<StepType>(StepType);
