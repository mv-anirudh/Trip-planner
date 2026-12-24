"use client";

import Link from "next/link";
import { Kuttan } from "@/components/brand/Kuttan";

export default function Error({ retry }: { error: Error; retry: () => void }) {
  return (
    <main id="main" className="mx-auto flex min-h-svh max-w-3xl flex-col items-start justify-center px-5 py-16 sm:px-6">
      <Kuttan pose="idle" className="h-36 w-auto" />
      <h1 className="mt-4 font-poster text-[clamp(2.4rem,11vw,4rem)]">This page didn&apos;t load</h1>
      <p className="mt-3 max-w-[40ch] text-lg">Something broke on our side or the connection dropped. Try again.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-bold text-sun active:scale-[0.97]">
          Try again
        </button>
        <Link href="/trips" className="inline-flex min-h-12 items-center rounded-full bg-paper px-6 font-bold">
          All trips
        </Link>
      </div>
    </main>
  );
}
