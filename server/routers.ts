import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  servers: router({
    list: publicProcedure.query(async () => {
      return db.getAllServers();
    }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getServerById(input.id);
      }),
  }),

  orders: router({
    list: publicProcedure
      .input(
        z.object({
          serverId: z.number().optional(),
          type: z.enum(["items", "adena", "account"]).optional(),
          minPrice: z.number().optional(),
          maxPrice: z.number().optional(),
          status: z.enum(["active", "sold", "cancelled"]).optional(),
        })
      )
      .query(async ({ input }) => {
        return db.getOrders(input);
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getOrderById(input.id);
      }),

    myOrders: protectedProcedure.query(async ({ ctx }) => {
      return db.getOrdersByUserId(ctx.user.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          serverId: z.number(),
          type: z.enum(["items", "adena", "account"]),
          title: z.string().min(3).max(200),
          description: z.string().optional(),
          quantity: z.number().min(1).default(1),
          price: z.number().min(1), // Preço em centavos
          imageUrl: z.string().url().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const order = await db.createOrder({
          ...input,
          userId: ctx.user.id,
        });
        return order;
      }),

    updateStatus: protectedProcedure
      .input(
        z.object({
          orderId: z.number(),
          status: z.enum(["active", "sold", "cancelled"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // Verificar se o usuário é o dono da ordem
        const order = await db.getOrderById(input.orderId);
        if (!order || order.userId !== ctx.user.id) {
          throw new Error("Unauthorized");
        }
        await db.updateOrderStatus(input.orderId, input.status);
        return { success: true };
      }),

    calculateFee: publicProcedure
      .input(z.object({ price: z.number() }))
      .query(({ input }) => {
        const fee = db.calculateFee(input.price);
        return { fee, total: input.price + fee };
      }),
  }),
});

export type AppRouter = typeof appRouter;
