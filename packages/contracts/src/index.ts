import {
	type InferContractRouterInputs,
	type InferContractRouterOutputs,
	oc,
} from "@orpc/contract";
import { listPlanetsContract } from "./planets/listPlanets";

export const contract = oc.router({
	planets: {
		list: listPlanetsContract,
	},
});

export type Inputs = InferContractRouterInputs<typeof contract>;
export type Outputs = InferContractRouterOutputs<typeof contract>;
