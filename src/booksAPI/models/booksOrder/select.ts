import z from "zod";

const select = {
	query: z.object({
		page: z.coerce.number().min(1).default(1),
		pageSize: z.coerce.number().min(1).default(20),
		filter: z.enum(["bookId", "orderedBy", "phone"]).default("bookId"),
		sort: z.enum(["asc", "desc"]).default("asc"),
	}),
};

export default select;
