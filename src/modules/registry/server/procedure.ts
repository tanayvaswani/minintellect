import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { db } from "@/db";
import { registry } from "@/db/schema";

import { registryInsertSchema } from "../schema";
import { and, desc, eq, getTableColumns } from "drizzle-orm";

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
  getMany: protectedProcedure
    .input(
      z.object({
        status: z.enum(["active", "archived"]).default("active"),
      })
    )
    .query(async ({ ctx, input }) => {
      const registries = await db
        .select({ ...getTableColumns(registry) })
        .from(registry)
        .where(
          and(
            eq(registry.userId, ctx.auth.user.id),
            eq(registry.status, input.status)
          )
        )
        .orderBy(desc(registry.createdAt));

      return registries;
    }),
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
