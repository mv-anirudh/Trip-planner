import { Icon } from "@/components/ui/Icon";

/** Tip (yellow) and warning (red) notes inside a day. */
export function Callout({ kind, children }: { kind: "tip" | "warning"; children: string }) {
  const tip = kind === "tip";
  return (
    <div className={`flex gap-3 rounded-2xl px-4 py-3.5 ${tip ? "bg-tip" : "bg-warn"}`}>
      <span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${tip ? "bg-ink text-sun" : "bg-red-deep text-white"}`} aria-hidden="true">
        <Icon name={tip ? "tip" : "warning"} size={17} />
      </span>
      <p className="leading-snug">
        <strong className={`mr-1.5 text-sm font-extrabold tracking-wide uppercase ${tip ? "text-ink" : "text-red-deep"}`}>{tip ? "Tip" : "Watch out"}</strong>
        {children}
      </p>
    </div>
  );
}
