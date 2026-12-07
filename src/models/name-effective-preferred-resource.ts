import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the preferred resource list. */
export const NameEffectivePreferredResource = {
  Ec2InstanceTypes: "Ec2InstanceTypes",
} as const;
export type NameEffectivePreferredResource =
  | (typeof NameEffectivePreferredResource)[keyof typeof NameEffectivePreferredResource]
  | (string & {});

export const nameEffectivePreferredResourceSchema: EnumSchema<NameEffectivePreferredResource> =
  s.enumOf<NameEffectivePreferredResource>(NameEffectivePreferredResource);
