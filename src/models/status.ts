import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enrollment status of the account: Active, Inactive, Pending, or Failed. */
export const Status = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
