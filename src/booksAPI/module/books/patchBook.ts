import { eq } from "drizzle-orm";
import type z from "zod";
import { db } from "../../../../db/client";
import { booksTable } from "../../../../db/schema";
import { CustomError } from "../../../customError/customErrors";
import type update from "../../models/books/update";

interface IData {
	id: string;
	body: z.infer<typeof update.body>;
}

export async function patchBook({ id, body }: IData) {
	try {
		const [patchBook] = await db
			.update(booksTable)
			.set(body)
			.where(eq(booksTable.id, id))
			.returning();

		return patchBook;
	} catch {
		return new CustomError(400, "Bad request");
	}
}
