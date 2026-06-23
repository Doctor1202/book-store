import z from "zod";

const selectAll = {
	query: z.object({
		page: z.coerce.number().min(1).default(1),
		pageSize: z.coerce.number().min(1).default(20),
		filter: z.enum(["author", "name", "bookNumber"]).default("author"),
		sort: z.enum(["asc", "desc"]).default("asc"),
	}),
};

export default selectAll;
