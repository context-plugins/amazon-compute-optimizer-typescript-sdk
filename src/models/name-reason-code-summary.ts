import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the finding reason code. */
export const NameReasonCodeSummary = {
  MemoryOverprovisioned: "MemoryOverprovisioned",
  MemoryUnderprovisioned: "MemoryUnderprovisioned",
} as const;
export type NameReasonCodeSummary =
  | (typeof NameReasonCodeSummary)[keyof typeof NameReasonCodeSummary]
  | (string & {});

export const nameReasonCodeSummarySchema: EnumSchema<NameReasonCodeSummary> =
  s.enumOf<NameReasonCodeSummary>(NameReasonCodeSummary);
