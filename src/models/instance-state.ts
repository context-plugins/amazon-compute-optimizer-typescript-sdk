import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the instance when the recommendation was generated. */
export const InstanceState = {
  Pending: "pending",
  Running: "running",
  ShuttingDown: "shutting-down",
  Terminated: "terminated",
  Stopping: "stopping",
  Stopped: "stopped",
} as const;
export type InstanceState = (typeof InstanceState)[keyof typeof InstanceState] | (string & {});

export const instanceStateSchema: EnumSchema<InstanceState> = s.enumOf<InstanceState>(InstanceState);
