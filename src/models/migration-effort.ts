import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The level of effort required to migrate from the current instance type to the recommended
 * instance type. For example, the migration effort is Low if Amazon EMR is the inferred workload
 * type and an Amazon Web Services Graviton instance type is recommended. The migration effort is
 * Medium if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type
 * is recommended. The migration effort is VeryLow if both the current and recommended instance
 * types are of the same CPU architecture.
 */
export const MigrationEffort = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type MigrationEffort = (typeof MigrationEffort)[keyof typeof MigrationEffort] | (string & {});

export const migrationEffortSchema: EnumSchema<MigrationEffort> = s.enumOf<MigrationEffort>(MigrationEffort);
