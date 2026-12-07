import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameJobFilterSchema, type NameJobFilter } from "./name-job-filter.js";

export type JobFilter = {
  /**
   * The name of the filter. Specify ResourceType to return export jobs of a specific resource type
   * (for example, Ec2Instance). Specify JobStatus to return export jobs with a specific status
   * (e.g, Complete).
   */
  name?: NameJobFilter;
  /**
   * The value of the filter. The valid values for this parameter are as follows, depending on what
   * you specify for the name parameter: Specify Ec2Instance or AutoScalingGroup if you specify the
   * name parameter as ResourceType. There is no filter for EBS volumes because volume
   * recommendations cannot be exported at this time. Specify Queued, InProgress, Complete, or
   * Failed if you specify the name parameter as JobStatus.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobFilterSchema: Schema<JobFilter> = s.object<JobFilter>(
  {
    name: s.optional(s.lazy(() => nameJobFilterSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
