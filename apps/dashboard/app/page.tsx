import { getQueryClient, HydrateClient } from "../lib/query/hydration";
import { orpc } from "../lib/tanstack";
import { PlanetList } from "./list-planet";

const IndexPage = async () => {
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery(
		orpc.planets.list.queryOptions({ input: { limit: 10 } }),
	);

	return (
		<HydrateClient client={queryClient}>
			<PlanetList />
		</HydrateClient>
	);
};

export default IndexPage;
