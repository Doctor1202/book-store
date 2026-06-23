import Elysia from "elysia";
import BookOrderModels from "./models/booksOrder";
import BookOrderServices from "./module/booksOrder";

// [ ]GET book-orders - дістати всі АКТИВНІ замовлення книг з пагінацією (фільтри по bookId, orderedBy, phone). Book розгорнути як об'єкт. Тобто bookId вже не виводитиметься в GET а виводитиметься обєкт book: { id, name, author і т д }
// [ ]GET book-orders/:id дістати замовлення по id. Book тут теж розгорнути як об'єкт
// [*]POST book-orders - створити запис в book_orders таблиці (id книги, номер телефону хто замовив і т д.) Не можна шоб в БД було кілька записів з bookId i status ACTIVE
// [*]PATCH book-orders/:id - редагування виданих АКТИВНИХ замовлень по id. Можна змінювати orderedBy, phone.
// [ ]PATCH book-orders/:id/archive - деактивує замовлення змінюючи status на ARCHIVED і вказується дата в поле returnedAt, тобто коли повернуто книгу.

export const booksOrderRoute = new Elysia({ prefix: "/book-orders" })
	.get(
		"",
		async ({ query }) => {
			return await BookOrderServices.getAllBookOrder({ query });
		},
		{ ...BookOrderModels.select },
	)
	.get(
		"/active",
		async ({ query }) => {
			return await BookOrderServices.getActiveBookOrder({ query });
		},
		{ ...BookOrderModels.select },
	)
	.get(
		"/archive",
		async ({ query }) => {
			return await BookOrderServices.getArchiveBookOrder({ query });
		},
		{ ...BookOrderModels.select },
	)
	.get(
		"/:id",
		async ({ params }) => {
			return await BookOrderServices.getBookOrderById({ params });
		},
		{ ...BookOrderModels.selectById },
	)
	.post(
		"",
		async ({ body }) => {
			return await BookOrderServices.createBookOrder({ body });
		},
		{ ...BookOrderModels.create },
	)
	.patch(
		"/:id",
		async ({ params, body }) => {
			return await BookOrderServices.patchBookOrderById({ params, body });
		},
		{ ...BookOrderModels.patchById },
	)
	.patch(
		"/:id/archive",
		async ({ params }) => {
			return await BookOrderServices.patchBookOrderByIdArchive({ params });
		},
		{ ...BookOrderModels.bookOrderArchive },
	);
