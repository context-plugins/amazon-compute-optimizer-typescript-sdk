import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparison operator used to evaluate the attribute against the specified values. */
export const Comparison = {
  StringEquals: "StringEquals",
  StringNotEquals: "StringNotEquals",
  StringEqualsIgnoreCase: "StringEqualsIgnoreCase",
  StringNotEqualsIgnoreCase: "StringNotEqualsIgnoreCase",
  StringLike: "StringLike",
  StringNotLike: "StringNotLike",
  NumericEquals: "NumericEquals",
  NumericNotEquals: "NumericNotEquals",
  NumericLessThan: "NumericLessThan",
  NumericLessThanEquals: "NumericLessThanEquals",
  NumericGreaterThan: "NumericGreaterThan",
  NumericGreaterThanEquals: "NumericGreaterThanEquals",
  StringEqualsIfExists: "StringEqualsIfExists",
  StringNotEqualsIfExists: "StringNotEqualsIfExists",
  StringEqualsIgnoreCaseIfExists: "StringEqualsIgnoreCaseIfExists",
  StringNotEqualsIgnoreCaseIfExists: "StringNotEqualsIgnoreCaseIfExists",
  StringLikeIfExists: "StringLikeIfExists",
  StringNotLikeIfExists: "StringNotLikeIfExists",
  NumericEqualsIfExists: "NumericEqualsIfExists",
  NumericNotEqualsIfExists: "NumericNotEqualsIfExists",
  NumericLessThanIfExists: "NumericLessThanIfExists",
  NumericLessThanEqualsIfExists: "NumericLessThanEqualsIfExists",
  NumericGreaterThanIfExists: "NumericGreaterThanIfExists",
  NumericGreaterThanEqualsIfExists: "NumericGreaterThanEqualsIfExists",
} as const;
export type Comparison = (typeof Comparison)[keyof typeof Comparison] | (string & {});

export const comparisonSchema: EnumSchema<Comparison> = s.enumOf<Comparison>(Comparison);
