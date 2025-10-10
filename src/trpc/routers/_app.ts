import { registryRouter } from "@/modules/registry/server/procedure";

import { createTRPCRouter } from "../init";

export const appRouter = createTRPCRouter({
  registry: registryRouter,
});

export type AppRouter = typeof appRouter;
