import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes if an Amazon EC2 instance is idle. */
export const Idle = {
  True: "True",
  False: "False",
} as const;
export type Idle = (typeof Idle)[keyof typeof Idle] | (string & {});

export const idleSchema: EnumSchema<Idle> = s.enumOf<Idle>(Idle);
