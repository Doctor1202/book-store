import { asc, desc } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksTable } from "../../../../db/schema";
import type BooksModel from "../../models/books";

type IData = {
	query: z.infer<typeof BooksModel.selectAll.query>;
};

export async function getBooksWithPagination({ query }: IData) {
	const { filter: bookFilter, sort, page = 1, pageSize = 20 } = query;

	const offset = (page - 1) * pageSize;
	const filter =
		bookFilter === "author"
			? booksTable.author
			: bookFilter === "name"
				? booksTable.name
				: bookFilter === "bookNumber"
					? booksTable.bookNumber
					: booksTable.id;

	const orderBy = sort === "desc" ? desc(filter) : asc(filter);

	// "author", "name", "bookNumber"

	const allBooks = await db.query.booksTable.findMany({
		orderBy,
		limit: pageSize,
		offset: offset,
	});
	return { allBooks };
}
