import z from "zod";

export const parsedQuaryBooks = z.object({
	filter: z.enum(["author", "name", "bookNumber"]).optional(),
	sort: z.enum(["asc", "desc"]),
	page: z.coerce.number().min(1).default(1),
	pageSize: z.coerce.number().min(1).max(100).default(20),
});

export const parsedParamsBooks = z.object({
	id: z.uuid(),
});
