"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { orpc } from "../lib/tanstack";

export function PlanetList() {
	const { data: planets } = useSuspenseQuery(
		orpc.planets.list.queryOptions({ input: { limit: 10 } }),
	);

	return <pre>{JSON.stringify(planets, null, 2)}</pre>;
}
