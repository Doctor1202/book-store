import z from "zod";

const bookOrderArchive = {
	params: z.object({
		id: z.uuid(),
	}),
};

export default bookOrderArchive;
