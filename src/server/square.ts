import "server-only";

import { SquareClient, SquareEnvironment } from "square";

import { env } from "@/env";

export const square = new SquareClient({
  token: env.SQUARE_ACCESS_TOKEN,
  environment: SquareEnvironment.Sandbox,
});

export const squareLocationId = env.SQUARE_LOCATION_ID;