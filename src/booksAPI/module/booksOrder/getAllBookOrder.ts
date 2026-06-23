import { asc, desc } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksOrdersTable } from "../../../../db/schema";
import type select from "../../models/booksOrder/select";

interface IData {
	query: z.infer<typeof select.query>;
}

async function getAllBookOrder({ query }: IData) {
	const { filter: bookOrderFilter, sort, page = 1, pageSize = 20 } = query;

	const offset = (page - 1) * pageSize;
	const filter =
		bookOrderFilter === "bookId"
			? booksOrdersTable.bookId
			: bookOrderFilter === "orderedBy"
				? booksOrdersTable.orderedBy
				: bookOrderFilter === "phone"
					? booksOrdersTable.phone
					: booksOrdersTable.id;

	// "bookId", "orderedBy", "phone"
	const orderBy = sort === "desc" ? desc(filter) : asc(filter);

	const getAllActiveBooks = await db.query.booksOrdersTable.findMany({
		orderBy,
		limit: pageSize,
		offset: offset,
		with: { book: true },
	});

	return getAllActiveBooks;
}

export default getAllBookOrder;
