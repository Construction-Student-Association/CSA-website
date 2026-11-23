import { employerRouter } from "@/server/api/routers/employer";
import { postRouter } from "@/server/api/routers/post";
import { sponsorshipRouter } from "@/server/api/routers/sponsorship";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

export const appRouter = createTRPCRouter({
  post: postRouter,
  employer: employerRouter,
  sponsorship: sponsorshipRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);