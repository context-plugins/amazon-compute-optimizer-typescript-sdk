import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CpuVendorArchitecture = {
  AwsArm64: "AWS_ARM64",
  Current: "CURRENT",
} as const;
export type CpuVendorArchitecture =
  | (typeof CpuVendorArchitecture)[keyof typeof CpuVendorArchitecture]
  | (string & {});

export const cpuVendorArchitectureSchema: EnumSchema<CpuVendorArchitecture> =
  s.enumOf<CpuVendorArchitecture>(CpuVendorArchitecture);
