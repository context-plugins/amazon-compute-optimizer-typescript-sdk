import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The edition of the license for the application that runs on the instance. */
export const LicenseEdition = {
  Enterprise: "Enterprise",
  Standard: "Standard",
  Free: "Free",
  NoLicenseEditionFound: "NoLicenseEditionFound",
} as const;
export type LicenseEdition = (typeof LicenseEdition)[keyof typeof LicenseEdition] | (string & {});

export const licenseEditionSchema: EnumSchema<LicenseEdition> = s.enumOf<LicenseEdition>(LicenseEdition);
