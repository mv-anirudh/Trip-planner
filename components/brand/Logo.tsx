import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

/** Logo badge plus channel name, linking home. */
export function LogoLink({ tone = "ink", compact = false }: { tone?: "ink" | "light" | "inherit"; compact?: boolean }) {
  return (
    <Link href="/" className={`inline-flex min-h-11 items-center gap-2.5 font-bold ${{ light: "text-paper", ink: "text-ink", inherit: "" }[tone]}`}>
      <span className="grid size-11 place-items-center overflow-hidden rounded-full bg-cream shadow-[0_4px_10px_-4px_rgb(0_0_0/0.4)]">
        <Image src="/logo.png" alt="" width={40} height={38} priority className="size-9 object-contain" />
      </span>
      <span className={compact ? "leading-tight max-sm:max-w-20 max-sm:text-sm" : "leading-tight"}>
        {SITE.name}
        <span className="sr-only"> home</span>
      </span>
    </Link>
  );
}
