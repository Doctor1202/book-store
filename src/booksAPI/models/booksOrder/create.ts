import z from "zod";
import { BookOrderSchema } from "../../../../db/schema";

const create = {
	body: BookOrderSchema.insert,
	response: {
		204: z.void(),
		400: z.string(),
	},
};

export default create;
