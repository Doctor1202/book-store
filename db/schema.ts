import { relations } from "drizzle-orm";
import {
	numeric,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";

export const orderStatusEnum = pgEnum("status", ["ACTIVE", "ARCHIVED"]);

export const booksTable = pgTable("books_table", {
	id: uuid().defaultRandom().primaryKey(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at")
		.defaultNow()
		.notNull()
		.$onUpdate(() => new Date()),
	name: text().notNull(),
	author: text().notNull(),
	bookNumber: numeric("book_number", { scale: 0, precision: 6, mode: "number" })
		.unique()
		.notNull(),
});

export const booksOrdersTable = pgTable("books_orders_table", {
	id: uuid().defaultRandom().primaryKey(),
	orderedAt: timestamp("ordered_at").defaultNow().notNull(),
	returnedAt: timestamp("returned_at"),
	orderedBy: text("ordered_by").notNull(),
	phone: text().notNull(),
	bookId: uuid("book_id")
		.references(() => booksTable.id, {
			onDelete: "cascade",
		})
		.notNull(),
	status: orderStatusEnum().default("ACTIVE").notNull(),
});

export const booksOrdersRelations = relations(booksTable, ({ many }) => ({
	bookOrder: many(booksOrdersTable),
}));

export const bookRelations = relations(booksOrdersTable, ({ one }) => ({
	book: one(booksTable, {
		fields: [booksOrdersTable.bookId],
		references: [booksTable.id],
	}),
}));

export const BookSchema = {
	select: createSelectSchema(booksTable),
	insert: createInsertSchema(booksTable).pick({
		name: true,
		author: true,
		bookNumber: true,
	}),
	update: createUpdateSchema(booksTable).pick({
		name: true,
		author: true,
	}),
};

export const BookOrderSchema = {
	select: createSelectSchema(booksOrdersTable),
	insert: createInsertSchema(booksOrdersTable).pick({
		orderedBy: true,
		phone: true,
		bookId: true,
	}),
	update: createUpdateSchema(booksOrdersTable).pick({
		orderedBy: true,
		phone: true,
	}),
};
// id: uuid,
// orderedAt: Date,
// returnedAt: Date | null,
// orderedBy: text,
// phone: text, (Номер телефону має завжди записуватися в БД як, наприклад, 380994824244 без дужок, плюсів, мінусів і т д).
// bookId: uuid,
// status: orderStatus(ACTIVE по дефолту, ARCHIVED)
