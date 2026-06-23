import { eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksOrdersTable } from "../../../../db/schema";
import { CustomError } from "../../../customError/customErrors";
import type BookOrderModels from "../../models/booksOrder";

interface IData {
	params: z.infer<typeof BookOrderModels.selectById.params>;
}

async function getBookOrderById({ params }: IData) {
	if (!params) throw Error("Не було введено індентифікатора");

	const findBookOrder = await db.query.booksOrdersTable.findFirst({
		where: eq(booksOrdersTable.bookId, params.id),
		with: { book: true },
	});

	if (!findBookOrder) throw new CustomError(404, "Book order not found");

	return findBookOrder;
}

export default getBookOrderById;
