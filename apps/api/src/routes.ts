import { implement } from "@orpc/server";
import { contract } from "@workspace/contract";

export const os = implement(contract);

export const router = os.router({});
