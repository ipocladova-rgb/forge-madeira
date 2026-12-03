"use client";

import { track } from "@/lib/track";

/** Ссылка-кнопка с событием аналитики по клику. */
export function TrackLink({ event, params, ...props }: React.ComponentProps<"a"> & { event: string; params?: Record<string, string> }) {
  return <a {...props} onClick={() => track(event, params)} />;
}
