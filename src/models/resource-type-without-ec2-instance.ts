import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource being evaluated. */
export const ResourceTypeWithoutEc2Instance = {
  EbsVolume: "EbsVolume",
} as const;
export type ResourceTypeWithoutEc2Instance =
  | (typeof ResourceTypeWithoutEc2Instance)[keyof typeof ResourceTypeWithoutEc2Instance]
  | (string & {});

export const resourceTypeWithoutEc2InstanceSchema: EnumSchema<ResourceTypeWithoutEc2Instance> =
  s.enumOf<ResourceTypeWithoutEc2Instance>(ResourceTypeWithoutEc2Instance);
