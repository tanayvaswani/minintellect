import { and, desc, eq, getTableColumns } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { db } from "@/db";
import { registry } from "@/db/schema";
import { TRPCError } from "@trpc/server";

import { registryInsertSchema, registryUpdateSchema } from "../schema";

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
    .query(async ({ ctx, input }) => {
      const [existingRegistry] = await db
        .select({ ...getTableColumns(registry) })
        .from(registry)
        .where(
          and(eq(registry.userId, ctx.auth.user.id), eq(registry.id, input.id))
        );
      if (!existingRegistry) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Registry not found",
        });
      }

      return existingRegistry;
    }),
  update: protectedProcedure
    .input(registryUpdateSchema)
    .mutation(async ({ ctx, input }) => {
      const [updatedRegistry] = await db
        .update(registry)
        .set(input)
        .where(
          and(eq(registry.id, input.id), eq(registry.userId, ctx.auth.user.id))
        )
        .returning();
      if (!updatedRegistry) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Registry not found",
        });
      }

      return updatedRegistry;
    }),
  remove: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [removedRegistry] = await db
        .delete(registry)
        .where(
          and(eq(registry.id, input.id), eq(registry.userId, ctx.auth.user.id))
        )
        .returning();
      if (!removedRegistry) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Registry not found",
        });
      }

      return removedRegistry;
    }),
});
