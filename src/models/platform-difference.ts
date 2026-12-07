import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PlatformDifference = {
  Hypervisor: "Hypervisor",
  NetworkInterface: "NetworkInterface",
  StorageInterface: "StorageInterface",
  InstanceStoreAvailability: "InstanceStoreAvailability",
  VirtualizationType: "VirtualizationType",
  Architecture: "Architecture",
} as const;
export type PlatformDifference = (typeof PlatformDifference)[keyof typeof PlatformDifference] | (string & {});

export const platformDifferenceSchema: EnumSchema<PlatformDifference> =
  s.enumOf<PlatformDifference>(PlatformDifference);
