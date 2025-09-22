import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ContractRouterClient } from "@orpc/contract";
import type { contract } from "@workspace/contract";

const link = new RPCLink({
	url: "http://localhost:3001/rpc",
	// headers: () => ({
	// 	authorization: "Bearer token",
	// }),
	// interceptors: [
	// 	onError((error) => {
	// 		console.error(error);
	// 	}),
	// ],
});

export const client: ContractRouterClient<typeof contract> =
	createORPCClient(link);
