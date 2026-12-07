import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsVolumeConfiguration = {
  /** The EBS volume type, such as gp2, gp3, io1, io2, st1, or sc1. */
  type?: string;
  /** The size of the EBS volume in gibibytes (GiB). */
  sizeInGib?: number;
  /** The number of I/O operations per second (IOPS) provisioned for the volume. */
  iops?: number;
  /**
   * The throughput in MiB/s provisioned for the volume (applicable to gp3, io1, and io2bx volumes).
   */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeConfigurationSchema: Schema<EbsVolumeConfiguration> = s.object<EbsVolumeConfiguration>(
  {
    type: s.optional(s.string()),
    sizeInGib: s.optional(s.int()),
    iops: s.optional(s.int()),
    throughput: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
