import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeConfiguration = {
  /**
   * The volume type. The volume types can be the following: General Purpose SSD gp2 and gp3
   * Provisioned IOPS SSD io1, io2, and io2 Block Express Throughput Optimized HDD st1 Cold HDD sc1
   * Magnetic volumes standard
   */
  volumeType?: string;
  /** The size of the volume, in GiB. */
  volumeSize?: number;
  /** The baseline IOPS of the volume. */
  volumeBaselineIops?: number;
  /** The burst IOPS of the volume. */
  volumeBurstIops?: number;
  /** The baseline throughput of the volume. */
  volumeBaselineThroughput?: number;
  /** The burst throughput of the volume. */
  volumeBurstThroughput?: number;
  /** Contains the image used to boot the instance during launch. */
  rootVolume?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeConfigurationSchema: Schema<VolumeConfiguration> = s.object<VolumeConfiguration>(
  {
    volumeType: s.optional(s.string()),
    volumeSize: s.optional(s.int()),
    volumeBaselineIops: s.optional(s.int()),
    volumeBurstIops: s.optional(s.int()),
    volumeBaselineThroughput: s.optional(s.int()),
    volumeBurstThroughput: s.optional(s.int()),
    rootVolume: s.optional(s.boolean()),
    _keysMap: {
      volumeBaselineIops: "volumeBaselineIOPS",
      volumeBurstIops: "volumeBurstIOPS",
    },
  },
  { additionalProperties: s.json() },
);
