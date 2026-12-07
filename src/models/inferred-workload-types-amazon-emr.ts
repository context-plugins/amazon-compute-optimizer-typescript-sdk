import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InferredWorkloadTypesAmazonEmr = {
  AmazonEmr: "AmazonEmr",
  ApacheCassandra: "ApacheCassandra",
  ApacheHadoop: "ApacheHadoop",
  Memcached: "Memcached",
  Nginx: "Nginx",
  PostgreSql: "PostgreSql",
  Redis: "Redis",
  Kafka: "Kafka",
  SqlServer: "SQLServer",
} as const;
export type InferredWorkloadTypesAmazonEmr =
  | (typeof InferredWorkloadTypesAmazonEmr)[keyof typeof InferredWorkloadTypesAmazonEmr]
  | (string & {});

export const inferredWorkloadTypesAmazonEmrSchema: EnumSchema<InferredWorkloadTypesAmazonEmr> =
  s.enumOf<InferredWorkloadTypesAmazonEmr>(InferredWorkloadTypesAmazonEmr);
