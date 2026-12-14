"use client";

import {
  memo,
  useEffect,
  useId,
  useRef,
  type MutableRefObject,
} from "react";

import { env } from "@/env";

export type SquareCard = {
  attach: (selector: string) => Promise<void>;
  destroy?: () => Promise<void>;
  tokenize: () => Promise<{
    status: string;
    token?: string;
    errors?: { message: string }[];
  }>;
};

declare global {
  interface Window {
    Square?: {
      payments: (
        applicationId: string,
        locationId: string,
      ) => Promise<{
        card: () => Promise<SquareCard>;
      }>;
    };
  }
}

function squareScriptUrl(applicationId: string) {
  return applicationId.startsWith("sandbox-")
    ? "https://sandbox.web.squarecdn.com/v1/square.js"
    : "https://web.squarecdn.com/v1/square.js";
}

async function loadSquareScript(applicationId: string) {
  if (window.Square) return;

  const existing = document.querySelector<HTMLScriptElement>(
    "script[data-square-web-payments]",
  );
  if (existing) {
    await new Promise<void>((resolve, reject) => {
      if (window.Square) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Failed to load Square.js")),
        { once: true },
      );
    });
    return;
  }

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = squareScriptUrl(applicationId);
    script.async = true;
    script.dataset.squareWebPayments = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Square.js"));
    document.body.appendChild(script);
  });
}

type EmployerSquareCardProps = {
  holdId: string;
  disabled: boolean;
  onReadyChange: (ready: boolean) => void;
  onError: (message: string | null) => void;
  cardRef: MutableRefObject<SquareCard | null>;
};

function EmployerSquareCardInner({
  holdId,
  disabled,
  onReadyChange,
  onError,
  cardRef,
}: EmployerSquareCardProps) {
  const containerId = useId().replace(/:/g, "");
  const mountRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReadyChange);
  const onErrorRef = useRef(onError);
  onReadyRef.current = onReadyChange;
  onErrorRef.current = onError;

  useEffect(() => {
    if (disabled) {
      onReadyRef.current(false);
      return;
    }

    let cancelled = false;

    void (async () => {
      try {
        onErrorRef.current(null);
        onReadyRef.current(false);

        await loadSquareScript(env.NEXT_PUBLIC_SQUARE_APPLICATION_ID);
        if (cancelled || !window.Square || !mountRef.current) return;

        const selector = `#${containerId}`;
        mountRef.current.innerHTML = "";

        const payments = await window.Square.payments(
          env.NEXT_PUBLIC_SQUARE_APPLICATION_ID,
          env.NEXT_PUBLIC_SQUARE_LOCATION_ID,
        );
        const card = await payments.card();
        await card.attach(selector);

        if (cancelled) {
          await card.destroy?.();
          return;
        }

        cardRef.current = card;
        onReadyRef.current(true);
      } catch (e) {
        if (!cancelled) {
          onErrorRef.current(
            e instanceof Error ? e.message : "Square failed to load",
          );
          onReadyRef.current(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      const card = cardRef.current;
      cardRef.current = null;
      onReadyRef.current(false);
      void (async () => {
        await card?.destroy?.();
        if (mountRef.current) mountRef.current.innerHTML = "";
      })();
    };
  }, [holdId, disabled, containerId, cardRef]);

  return (
    <div
      ref={mountRef}
      id={containerId}
      className="mb-4 min-h-[90px]"
      aria-hidden={disabled}
    />
  );
}

export const EmployerSquareCard = memo(
  EmployerSquareCardInner,
  (prev, next) =>
    prev.holdId === next.holdId && prev.disabled === next.disabled,
);