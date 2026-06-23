import z from "zod";

const selectById = {
	params: z.object({
		id: z.string(),
	}),
};
export default selectById;
