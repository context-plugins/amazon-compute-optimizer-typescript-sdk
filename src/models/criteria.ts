import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { doubleCriteriaConditionSchema, type DoubleCriteriaCondition } from "./double-criteria-condition.js";
import {
  integerCriteriaConditionSchema,
  type IntegerCriteriaCondition,
} from "./integer-criteria-condition.js";
import {
  resourceTagsCriteriaConditionSchema,
  type ResourceTagsCriteriaCondition,
} from "./resource-tags-criteria-condition.js";
import { stringCriteriaConditionSchema, type StringCriteriaCondition } from "./string-criteria-condition.js";

export type Criteria = {
  /** Filter criteria for Amazon Web Services regions where resources must be located. */
  region?: StringCriteriaCondition[];
  /** Filter criteria for specific resource ARNs to include or exclude. */
  resourceArn?: StringCriteriaCondition[];
  /** Filter criteria for EBS volume types, such as gp2, gp3, io1, io2, st1, or sc1. */
  ebsVolumeType?: StringCriteriaCondition[];
  /** Filter criteria for EBS volume sizes in gibibytes (GiB). */
  ebsVolumeSizeInGib?: IntegerCriteriaCondition[];
  /** Filter criteria for estimated monthly cost savings from the recommended action. */
  estimatedMonthlySavings?: DoubleCriteriaCondition[];
  /** Filter criteria for resource tags, allowing filtering by tag key and value combinations. */
  resourceTag?: ResourceTagsCriteriaCondition[];
  /** Filter criteria for the lookback period in days used to analyze resource utilization. */
  lookBackPeriodInDays?: IntegerCriteriaCondition[];
  /** Filter criteria indicating whether the recommended action requires a resource restart. */
  restartNeeded?: StringCriteriaCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const criteriaSchema: Schema<Criteria> = s.object<Criteria>(
  {
    region: s.optional(s.array(s.lazy(() => stringCriteriaConditionSchema))),
    resourceArn: s.optional(s.array(s.lazy(() => stringCriteriaConditionSchema))),
    ebsVolumeType: s.optional(s.array(s.lazy(() => stringCriteriaConditionSchema))),
    ebsVolumeSizeInGib: s.optional(s.array(s.lazy(() => integerCriteriaConditionSchema))),
    estimatedMonthlySavings: s.optional(s.array(s.lazy(() => doubleCriteriaConditionSchema))),
    resourceTag: s.optional(s.array(s.lazy(() => resourceTagsCriteriaConditionSchema))),
    lookBackPeriodInDays: s.optional(s.array(s.lazy(() => integerCriteriaConditionSchema))),
    restartNeeded: s.optional(s.array(s.lazy(() => stringCriteriaConditionSchema))),
  },
  { additionalProperties: s.json() },
);
