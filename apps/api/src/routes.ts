import { implement } from "@orpc/server";
import { contract } from "@workspace/contract";

export const os = implement(contract);

export const listPlanets = os.planets.list.handler(({ input }) => {
	console.log("input", input);

	return [
		{ id: 1, name: "Earth", description: "Blue planet" },
		{ id: 2, name: "Mars", description: "Red planet" },
	];
});

export const router = os.router({
	planets: {
		list: listPlanets,
	},
});
