import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ContractRouterClient } from "@orpc/contract";
import type { contract } from "@workspace/contract";

const link = new RPCLink({
	url: "http://localhost:3001/rpc",
});

export const client: ContractRouterClient<typeof contract> =
	createORPCClient(link);
