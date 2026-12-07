import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Schedule = {
  /**
   * The expression that defines when the schedule runs. cron expression is supported. A cron
   * expression consists of six fields separated by white spaces: (minutes hours day_of_month month
   * day_of_week year) You can schedule rules to run at most once per day. Your cron expression must
   * use specific values (not wildcards) for the minutes and hours fields. For example: (30 12 * *
   * *) runs daily at 12:30 PM UTC.
   */
  scheduleExpression?: string;
  /** The timezone to use when interpreting the schedule expression. */
  scheduleExpressionTimezone?: string;
  /**
   * The time window in minutes during which the automation rule can start implementing recommended
   * actions.
   */
  executionWindowInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    scheduleExpression: s.optional(s.string()),
    scheduleExpressionTimezone: s.optional(s.string()),
    executionWindowInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
