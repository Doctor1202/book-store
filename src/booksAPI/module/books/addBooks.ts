import type z from "zod";
import { db } from "../../../../db/client";
import { booksTable } from "../../../../db/schema";
import type BooksModel from "../../models/books";

interface IData {
	body: z.infer<typeof BooksModel.create.body>;
}

export async function addBooks({ body }: IData) {
	// POST books - додати кілька книг одразу (унікальний індекс по bookNumber) Якщо якась книга не додалась, то додаються всі ті шо можуть і тоді виводиться 206 код Partial Content і список тих книг шо не були додані. Якшо всі книги додані то 204 код No Content
	const errorMassage: string[] = [];

	for (const i of body) {
		try {
			await db.insert(booksTable).values(i);
		} catch {
			errorMassage.push(
				`Назва: ${i.name} ,Автор: ${i.author}, Номер книги: ${i.bookNumber}`,
			);
		}
	}

	console.log(errorMassage);

	if (errorMassage.length !== 0) {
		return { errorMassage };
	}

	return;

	// return await db.transaction(async (tx) => {
	// 	try {
	// 		const postBook = await tx.insert(booksTable).values(body).returning();
	// 		if (postBook.length === 0) throw new Error("Помилка при створенні книги");
	// 		return postBook;
	// 	} catch {
	// 		return new CustomError(
	// 			400,
	// 			"Номер книги використовується, введіть новий",
	// 		);
	// 	}
	// });
}
