"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { newYearPhase } from "@/lib/newYear";

const NewYearParty = dynamic(() => import("./NewYearParty"), { ssr: false });

const never = () => () => {};

/** Loads the New Year surprise on its two days, and nothing at all on any other. */
export function NewYear() {
  const on = useSyncExternalStore(never, () => newYearPhase(Date.now()) !== null, () => false);
  return on ? <NewYearParty /> : null;
}
