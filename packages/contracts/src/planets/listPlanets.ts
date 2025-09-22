import { oc } from "@orpc/contract";
import { z } from "zod";

export const PlanetSchema = z.object({
	id: z.number().int().min(1),
	name: z.string(),
	description: z.string().optional(),
});

export const listPlanetsContract = oc
	.route({
		method: "GET",
		path: "/planets",
		summary: "List all planets",
		tags: ["planets"],
	})
	.input(
		z.object({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: z.number().int().min(0).default(0),
		}),
	)
	.output(z.array(PlanetSchema));
