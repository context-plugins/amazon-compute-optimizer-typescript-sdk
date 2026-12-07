import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify ResourceType to return export jobs of a specific resource type
 * (for example, Ec2Instance). Specify JobStatus to return export jobs with a specific status (e.g,
 * Complete).
 */
export const NameJobFilter = {
  ResourceType: "ResourceType",
  JobStatus: "JobStatus",
} as const;
export type NameJobFilter = (typeof NameJobFilter)[keyof typeof NameJobFilter] | (string & {});

export const nameJobFilterSchema: EnumSchema<NameJobFilter> = s.enumOf<NameJobFilter>(NameJobFilter);
