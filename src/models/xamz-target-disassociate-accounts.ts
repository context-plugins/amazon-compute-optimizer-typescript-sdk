import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateAccounts = {
  ComputeOptimizerAutomationServiceDisassociateAccounts:
    "ComputeOptimizerAutomationService.DisassociateAccounts",
} as const;
export type XAmzTargetDisassociateAccounts =
  | (typeof XAmzTargetDisassociateAccounts)[keyof typeof XAmzTargetDisassociateAccounts]
  | (string & {});

export const xAmzTargetDisassociateAccountsSchema: EnumSchema<XAmzTargetDisassociateAccounts> =
  s.enumOf<XAmzTargetDisassociateAccounts>(XAmzTargetDisassociateAccounts);
