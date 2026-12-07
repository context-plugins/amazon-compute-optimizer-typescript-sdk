import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseEditionSchema, type LicenseEdition } from "./license-edition.js";
import { licenseModelSchema, type LicenseModel } from "./license-model.js";
import { licenseNameSchema, type LicenseName } from "./license-name.js";
import { metricSourceSchema, type MetricSource } from "./metric-source.js";

export type LicenseConfiguration = {
  /** The current number of cores associated with the instance. */
  numberOfCores?: number;
  /** The instance type used in the license. */
  instanceType?: string;
  /** The operating system of the instance. */
  operatingSystem?: string;
  /** The edition of the license for the application that runs on the instance. */
  licenseEdition?: LicenseEdition;
  /** The name of the license for the application that runs on the instance. */
  licenseName?: LicenseName;
  /** The license type associated with the instance. */
  licenseModel?: LicenseModel;
  /** The version of the license for the application that runs on the instance. */
  licenseVersion?: string;
  /**
   * The list of metric sources required to generate recommendations for commercial software
   * licenses.
   */
  metricsSource?: MetricSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConfigurationSchema: Schema<LicenseConfiguration> = s.object<LicenseConfiguration>(
  {
    numberOfCores: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    operatingSystem: s.optional(s.string()),
    licenseEdition: s.optional(s.lazy(() => licenseEditionSchema)),
    licenseName: s.optional(s.lazy(() => licenseNameSchema)),
    licenseModel: s.optional(s.lazy(() => licenseModelSchema)),
    licenseVersion: s.optional(s.string()),
    metricsSource: s.optional(s.array(s.lazy(() => metricSourceSchema))),
  },
  { additionalProperties: s.json() },
);
