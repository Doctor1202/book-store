import { eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksOrdersTable } from "../../../../db/schema";
import Status from "../../enums/bookOrderStatusEnum";
import type BookOrderModels from "../../models/booksOrder";

interface IData {
	params: z.infer<typeof BookOrderModels.bookOrderArchive.params>;
}

async function patchBookOrderByIdArchive({ params }: IData) {
	return await db
		.update(booksOrdersTable)
		.set({
			returnedAt: new Date(),
			status: Status.ARCHIVED,
		})
		.where(eq(booksOrdersTable.id, params.id))
		.returning();
}

export default patchBookOrderByIdArchive;
