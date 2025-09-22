import {
	type InferContractRouterInputs,
	type InferContractRouterOutputs,
	oc,
} from "@orpc/contract";

export const contract = oc.router({});

export type Inputs = InferContractRouterInputs<typeof contract>;
export type Outputs = InferContractRouterOutputs<typeof contract>;
