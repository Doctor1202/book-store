import Elysia from "elysia";
import BooksModel from "./models/books";
import { addBooks } from "./module/books/addBooks";
import { deleteBook } from "./module/books/deleteBook";
import { getBooksWithPagination } from "./module/books/getAllBooks";
import { getBookById } from "./module/books/getBookById";
import { patchBook } from "./module/books/patchBook";

export const booksRoute = new Elysia({ prefix: "/books" })
	.get(
		"",
		async ({ query }) => {
			return await getBooksWithPagination({ query });
		},
		{ ...BooksModel.selectAll },
	)
	.get(
		"/:id",
		async ({ params }) => {
			return await getBookById({ params });
		},
		{ ...BooksModel.selectById },
	)
	.post(
		"",
		async ({ body, status }) => {
			const result = await addBooks({ body });
			if (result?.errorMassage)
				return status(206, { errorMassage: result.errorMassage });
			return status(204, undefined);
		},
		{ ...BooksModel.create },
	)
	.patch(
		"/:id",
		async ({ params, body }) => {
			// PATCH books/:id - редагувати книгу по id. Можна змінювати name, author

			return await patchBook({ id: params.id, body });
		},
		{ ...BooksModel.update },
	)
	.delete(
		"/:id",
		async ({ params }) => {
			return await deleteBook({ id: params.id });
		},
		{ ...BooksModel.deleteBooks },
	);
