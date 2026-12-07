import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of preferred resource to customize. Compute Optimizer only supports the customization of
 * Ec2InstanceTypes.
 */
export const NamePreferredResource = {
  Ec2InstanceTypes: "Ec2InstanceTypes",
} as const;
export type NamePreferredResource =
  | (typeof NamePreferredResource)[keyof typeof NamePreferredResource]
  | (string & {});

export const namePreferredResourceSchema: EnumSchema<NamePreferredResource> =
  s.enumOf<NamePreferredResource>(NamePreferredResource);
