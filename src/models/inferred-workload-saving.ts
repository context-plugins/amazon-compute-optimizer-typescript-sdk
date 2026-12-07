import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { estimatedMonthlySavingsSchema, type EstimatedMonthlySavings } from "./estimated-monthly-savings.js";
import {
  inferredWorkloadTypesAmazonEmrSchema,
  type InferredWorkloadTypesAmazonEmr,
} from "./inferred-workload-types-amazon-emr.js";

export type InferredWorkloadSaving = {
  /**
   * The applications that might be running on the instance as inferred by Compute Optimizer.
   * Compute Optimizer can infer if one of the following applications might be running on the
   * instance: AmazonEmr - Infers that Amazon EMR might be running on the instance. ApacheCassandra
   * - Infers that Apache Cassandra might be running on the instance. ApacheHadoop - Infers that
   * Apache Hadoop might be running on the instance. Memcached - Infers that Memcached might be
   * running on the instance. NGINX - Infers that NGINX might be running on the instance. PostgreSql
   * - Infers that PostgreSQL might be running on the
   */
  inferredWorkloadTypes?: InferredWorkloadTypesAmazonEmr[];
  estimatedMonthlySavings?: EstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferredWorkloadSavingSchema: Schema<InferredWorkloadSaving> = s.object<InferredWorkloadSaving>(
  {
    inferredWorkloadTypes: s.optional(s.array(s.lazy(() => inferredWorkloadTypesAmazonEmrSchema))),
    estimatedMonthlySavings: s.optional(s.lazy(() => estimatedMonthlySavingsSchema)),
  },
  { additionalProperties: s.json() },
);
