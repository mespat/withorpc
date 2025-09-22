import { RPCHandler } from "@orpc/server/fetch";
import { CORSPlugin } from "@orpc/server/plugins";
import { Elysia } from "elysia";
import { router } from "./routes";

const handler = new RPCHandler(router, {
	plugins: [
		new CORSPlugin({
			origin: "http://localhost:3000",
		}),
	],
});

const app = new Elysia();

app.all(
	"/rpc*",
	async ({ request }) => {
		const { response } = await handler.handle(request, { prefix: "/rpc" });
		return response ?? new Response("Not Found", { status: 404 });
	},
	{ parse: "none" },
);

app.listen(3001, () =>
	console.log("🦊 Elysia RPC server running at http://localhost:3001"),
);
