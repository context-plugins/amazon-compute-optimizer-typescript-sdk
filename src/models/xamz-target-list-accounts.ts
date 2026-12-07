import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccounts = {
  ComputeOptimizerAutomationServiceListAccounts: "ComputeOptimizerAutomationService.ListAccounts",
} as const;
export type XAmzTargetListAccounts =
  | (typeof XAmzTargetListAccounts)[keyof typeof XAmzTargetListAccounts]
  | (string & {});

export const xAmzTargetListAccountsSchema: EnumSchema<XAmzTargetListAccounts> =
  s.enumOf<XAmzTargetListAccounts>(XAmzTargetListAccounts);
