import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enrollment status of the account. */
export const StatusVariantNqedln = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type StatusVariantNqedln =
  | (typeof StatusVariantNqedln)[keyof typeof StatusVariantNqedln]
  | (string & {});

export const statusVariantNqedlnSchema: EnumSchema<StatusVariantNqedln> =
  s.enumOf<StatusVariantNqedln>(StatusVariantNqedln);
