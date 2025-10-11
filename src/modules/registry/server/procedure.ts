import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import { registryInsertSchema } from "../schema";

export const registryRouter = createTRPCRouter({
  create: protectedProcedure
    .input(registryInsertSchema)
    .mutation(async ({ ctx, input }) => {}),
  getMany: protectedProcedure.query(async () => {}),
  getOne: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .query(async () => {}),
  update: protectedProcedure
    .input(registryInsertSchema)
    .mutation(async ({ ctx, input }) => {}),
  remove: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {}),
});
