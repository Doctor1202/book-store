import { eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksOrdersTable } from "../../../../db/schema";
import { CustomError } from "../../../customError/customErrors";
import type BookOrderModels from "../../models/booksOrder";

interface IData {
	params: z.infer<typeof BookOrderModels.patchById.params>;
	body: z.infer<typeof BookOrderModels.patchById.body>;
}

async function patchBookOrderById({ params, body }: IData) {
	const { orderedBy, phone } = body;

	const clearPhone = phone?.replace(/[^0-9]/g, "");

	try {
		return await db
			.update(booksOrdersTable)
			.set({
				orderedBy: orderedBy,
				phone: clearPhone,
			})
			.where(eq(booksOrdersTable.id, params.id))
			.returning();
	} catch {
		return new CustomError(400, "Bad request");
	}
}

export default patchBookOrderById;
