import { inferRouterOutputs } from "@trpc/server";

import type { AppRouter } from "@/trpc/routers/_app";

export type RegistryGetOne =
  inferRouterOutputs<AppRouter>["registry"]["getOne"];
