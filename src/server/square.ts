import "server-only";

import { SquareClient, SquareEnvironment } from "square";

import { env } from "@/env";
import { isSquareSandbox } from "@/lib/square-environment";

const sandbox = isSquareSandbox(env.NEXT_PUBLIC_SQUARE_APPLICATION_ID);

export const square = new SquareClient({
  token: env.SQUARE_ACCESS_TOKEN,
  environment: sandbox
    ? SquareEnvironment.Sandbox
    : SquareEnvironment.Production,
});

export const squareLocationId = env.SQUARE_LOCATION_ID;