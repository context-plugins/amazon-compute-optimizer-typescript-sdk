import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the license for the application that runs on the instance. */
export const LicenseName = {
  SqlServer: "SQLServer",
} as const;
export type LicenseName = (typeof LicenseName)[keyof typeof LicenseName] | (string & {});

export const licenseNameSchema: EnumSchema<LicenseName> = s.enumOf<LicenseName>(LicenseName);
