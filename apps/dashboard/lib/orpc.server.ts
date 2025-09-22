// lib/orpc.server.ts
import "server-only";

import { createRouterClient, type RouterClient } from "@orpc/server";
import { contract } from "@workspace/contract";

declare global {
	var $client: RouterClient<typeof contract> | undefined;
}

if (!globalThis.$client) {
	globalThis.$client = createRouterClient(contract);
}
