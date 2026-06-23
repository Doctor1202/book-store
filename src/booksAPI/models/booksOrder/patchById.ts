import z from "zod";
import { BookOrderSchema } from "../../../../db/schema";

const patchById = {
	params: z.object({ id: z.uuid() }),
	body: BookOrderSchema.update,
};

export default patchById;
