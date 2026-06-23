import { StatusMap } from "elysia";
import type { ObjectValues } from "elysia/types";
import { map, values } from "remeda";
import z from "zod";

export class CustomError extends Error {
	status: ObjectValues<StatusMap> = 500;

	constructor(
		code: ObjectValues<StatusMap> = 500,
		message = "Something went wrong",
	) {
		super(message);
		this.status = code;
	}

	static getSchema() {
		return z.object({
			error: z.string().trim(),
			status: z.union(map(values(StatusMap), (el) => z.literal(el))),
		});
	}
	getSchema() {
		return z.object({
			error: z.literal(this.message),
			status: z.literal(this.status),
		});
	}

	toResponse() {
		return Response.json(
			{
				error: this.message,
				status: this.status,
			},
			{ status: this.status },
		);
	}
}
