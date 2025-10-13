import { and, count, desc, eq, getTableColumns, ilike } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "@/trpc/init";
import { db } from "@/db";
import { registry } from "@/db/schema";
import { TRPCError } from "@trpc/server";
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  MIN_PAGE_SIZE,
} from "@/constants";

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
        page: z.number().default(DEFAULT_PAGE),
        pageSize: z
          .number()
          .min(MIN_PAGE_SIZE)
          .max(MAX_PAGE_SIZE)
          .default(DEFAULT_PAGE_SIZE),
        search: z.string().nullish(),
        status: z.enum(["active", "archived"]).default("active"),
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, pageSize, search, status } = input;

      const registries = await db
        .select({ ...getTableColumns(registry) })
        .from(registry)
        .where(
          and(
            eq(registry.userId, ctx.auth.user.id),
            eq(registry.status, status),
            search ? ilike(registry.name, `%${search}`) : undefined
          )
        )
        .orderBy(desc(registry.createdAt), desc(registry.id))
        .limit(pageSize)
        .offset((page - 1) * pageSize);

      const [totalRegistries] = await db
        .select({ count: count() })
        .from(registry)
        .where(
          and(
            eq(registry.userId, ctx.auth.user.id),
            eq(registry.status, status),
            search ? ilike(registry.name, `%${search}`) : undefined
          )
        );

      const totalPages = Math.ceil(totalRegistries.count / pageSize);

      return {
        items: registries,
        total: totalRegistries.count,
        totalPages: totalPages,
      };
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
