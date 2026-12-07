import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FindingReasonCode = {
  MemoryOverprovisioned: "MemoryOverprovisioned",
  MemoryUnderprovisioned: "MemoryUnderprovisioned",
  CpuOverprovisioned: "CPUOverprovisioned",
  CpuUnderprovisioned: "CPUUnderprovisioned",
} as const;
export type FindingReasonCode = (typeof FindingReasonCode)[keyof typeof FindingReasonCode] | (string & {});

export const findingReasonCodeSchema: EnumSchema<FindingReasonCode> =
  s.enumOf<FindingReasonCode>(FindingReasonCode);
