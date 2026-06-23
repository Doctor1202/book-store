import z from "zod";

const deleteBooks = {
	params: z.object({
		id: z.uuid(),
	}),
};

export default deleteBooks;
