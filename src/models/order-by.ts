import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { orderSchema, type Order } from "./order.js";

export type OrderBy = {
  /** The dimension values to sort the recommendations. */
  dimension?: Dimension;
  /** The order to sort the recommendations. */
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderBySchema: Schema<OrderBy> = s.object<OrderBy>(
  {
    dimension: s.optional(s.lazy(() => dimensionSchema)),
    order: s.optional(s.lazy(() => orderSchema)),
  },
  { additionalProperties: s.json() },
);
