import type { PgTable } from "drizzle-orm/pg-core";
import type { BuildRefine, NoUnknownKeys } from "drizzle-zod";

type SharedRefineType<T extends PgTable> = BuildRefine<
	T["_"]["columns"],
	undefined
>;

type SharedCompare<T extends PgTable> = T["$inferInsert"] | T["$inferSelect"];

export type SharedRefine<T extends PgTable> = NoUnknownKeys<
	SharedRefineType<T>,
	SharedCompare<T>
>;
