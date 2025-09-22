// lib/orpc.ts
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import type { contract } from "@workspace/contract";

const link = new RPCLink({
	url: () => {
		if (typeof window === "undefined") {
			throw new Error("RPCLink darf auf dem Server nicht verwendet werden");
		}
		return `${window.location.origin}/rpc`;
	},
});

export const client: RouterClient<typeof contract> =
	globalThis.$client ?? createORPCClient(link);
