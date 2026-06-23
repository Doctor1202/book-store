import { eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksOrdersTable } from "../../../../db/schema";
import { CustomError } from "../../../customError/customErrors";
import Status from "../../enums/bookOrderStatusEnum";
import type BookOrderModels from "../../models/booksOrder";

type IData = {
	body: z.infer<typeof BookOrderModels.create.body>;
};

async function createBookOrder({ body }: IData) {
	const { bookId, phone, orderedBy } = body;

	if (!bookId) throw Error("Книга не була вибрана");

	const clearPhone = phone.replace(/[^0-9]/g, "");

	const isOrderActive = await db.query.booksOrdersTable.findFirst({
		where: eq(booksOrdersTable.bookId, bookId),
	});

	if (isOrderActive?.status === Status.ACTIVE)
		throw new CustomError(400, "Не можна видати дану книгу");

	const createOrder = await db
		.insert(booksOrdersTable)
		.values({
			bookId: bookId,
			orderedBy: orderedBy,
			phone: clearPhone,
		})
		.returning();

	return createOrder;
}

export default createBookOrder;
