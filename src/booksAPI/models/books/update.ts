import z from "zod";
import { BookSchema } from "../../../../db/schema";

const update = {
	params: z.object({
		id: z.uuid(),
	}),
	body: BookSchema.update,
};

export default update;
