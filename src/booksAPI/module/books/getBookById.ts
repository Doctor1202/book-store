import { eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksTable } from "../../../../db/schema";
import { CustomError } from "../../../customError/customErrors";
import type BooksModel from "../../models/books";

interface IData {
	params: z.infer<typeof BooksModel.selectById.params>;
}

export async function getBookById({ params }: IData) {
	const { id } = params;

	const bookById = await db.query.booksTable.findFirst({
		where: eq(booksTable.id, id),
	});

	if (!bookById) throw new CustomError(404, "Не було знайдено книгу");

	return { bookById };
}
