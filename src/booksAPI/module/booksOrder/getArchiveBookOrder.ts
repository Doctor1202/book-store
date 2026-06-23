import { asc, desc, eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksOrdersTable } from "../../../../db/schema";
import Status from "../../enums/bookOrderStatusEnum";
import type select from "../../models/booksOrder/select";

interface IData {
	query: z.infer<typeof select.query>;
}

async function getArchiveBookOrder({ query }: IData) {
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
		where: eq(booksOrdersTable.status, Status.ARCHIVED),
		orderBy,
		limit: pageSize,
		offset: offset,
		with: { book: true },
	});

	return getAllActiveBooks;
}

export default getArchiveBookOrder;
