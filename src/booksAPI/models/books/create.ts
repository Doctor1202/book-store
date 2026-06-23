import z from "zod";
import { BookSchema } from "../../../../db/schema";

const create = {
	body: z.array(BookSchema.insert),
	response: {
		206: z.object({
			errorMassage: z.array(z.string()),
		}),
		204: z.void(),
		400: z.string(),
	},
};

export default create;
