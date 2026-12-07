import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEbsUtilizationMetricSchema,
  type NameEbsUtilizationMetric,
} from "./name-ebs-utilization-metric.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type EbsUtilizationMetric = {
  /**
   * The name of the utilization metric. The following utilization metrics are available:
   * VolumeReadOpsPerSecond - The completed read operations per second from the volume in a
   * specified period of time. Unit: Count VolumeWriteOpsPerSecond - The completed write operations
   * per second to the volume in a specified period of time. Unit: Count VolumeReadBytesPerSecond -
   * The bytes read per second from the volume in a specified period of time. Unit: Bytes
   * VolumeWriteBytesPerSecond - The bytes written to the volume in a specified period of time.
   * Unit: Bytes VolumeIOPSExceeded - Indicates whether the volume'
   */
  name?: NameEbsUtilizationMetric;
  /**
   * The statistic of the utilization metric. The Compute Optimizer API, Command Line Interface
   * (CLI), and SDKs return utilization metrics using only the Maximum statistic, which is the
   * highest value observed during the specified period. The Compute Optimizer console displays
   * graphs for some utilization metrics using the Average statistic, which is the value of Sum /
   * SampleCount during the specified period. For more information, see Viewing resource
   * recommendations in the Compute Optimizer User Guide. You can also get averaged utilization
   * metric data for your resources using Amazon CloudWatch. For
   */
  statistic?: Statistic;
  /** The value of the utilization metric. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsUtilizationMetricSchema: Schema<EbsUtilizationMetric> = s.object<EbsUtilizationMetric>(
  {
    name: s.optional(s.lazy(() => nameEbsUtilizationMetricSchema)),
    statistic: s.optional(s.lazy(() => statisticSchema)),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
