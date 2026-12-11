import { adminRouter } from "@/server/api/routers/admin";
import { ccRouter } from "@/server/api/routers/cc";
import { employerRouter } from "@/server/api/routers/employer";
import { postRouter } from "@/server/api/routers/post";
import { sponsorshipRouter } from "@/server/api/routers/sponsorship";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { studentRouter } from "@/server/api/routers/student";

export const appRouter = createTRPCRouter({
  post: postRouter,
  employer: employerRouter,
  sponsorship: sponsorshipRouter,
  student: studentRouter,
  cc: ccRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);