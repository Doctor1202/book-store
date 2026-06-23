import { eq } from "drizzle-orm";
import { db } from "../../../../db/client";
import { booksOrdersTable, booksTable } from "../../../../db/schema";
import { CustomError } from "../../../customError/customErrors";

interface IData {
	id: string;
}

export async function deleteBook({ id }: IData) {
	// DELETE books/:id - видалити книгу з бібліотеки (заборонено видаляти книгу якшо вона видана комусь, тобто є запис в book-orders зі статусом ACTIVE)

	const bookCheck = await db.query.booksOrdersTable.findFirst({
		where: eq(booksOrdersTable.bookId, id),
	});
	if (bookCheck?.status === "ACTIVE")
		throw new CustomError(400, "Книга не повернута");

	const removeBook = await db
		.delete(booksTable)
		.where(eq(booksTable.id, id))
		.returning();

	return removeBook;
}
