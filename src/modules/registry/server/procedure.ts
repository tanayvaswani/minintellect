import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

export const registryRouter = createTRPCRouter({
  getMany: protectedProcedure.query(async () => {}),
});
