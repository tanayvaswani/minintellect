import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { db } from "@/db";
import { registry } from "@/db/schema";

import { registryInsertSchema } from "../schema";

export const registryRouter = createTRPCRouter({
  create: protectedProcedure
    .input(registryInsertSchema)
    .mutation(async ({ ctx, input }) => {
      const [createdRegistry] = await db
        .insert(registry)
        .values({ ...input, userId: ctx.auth.user.id })
        .returning();

      return createdRegistry;
    }),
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
