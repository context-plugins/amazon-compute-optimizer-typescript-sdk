import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbStorageConfiguration = {
  /** The type of DB storage. */
  storageType?: string;
  /** The size of the DB storage in gigabytes (GB). */
  allocatedStorage?: number;
  /** The provisioned IOPs of the DB storage. */
  iops?: number;
  /**
   * The maximum limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of
   * the DB instance.
   */
  maxAllocatedStorage?: number;
  /** The storage throughput of the DB storage. */
  storageThroughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbStorageConfigurationSchema: Schema<DbStorageConfiguration> = s.object<DbStorageConfiguration>(
  {
    storageType: s.optional(s.string()),
    allocatedStorage: s.optional(s.int()),
    iops: s.optional(s.int()),
    maxAllocatedStorage: s.optional(s.int()),
    storageThroughput: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
