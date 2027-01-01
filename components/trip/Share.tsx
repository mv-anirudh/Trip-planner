"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { whatsappHref } from "@/lib/share";
import type { PdfInfo } from "@/lib/pdf";
import { ev } from "@/lib/track";
import { PDF_LABEL, pdfAttrs } from "./PdfLink";

type ShareProps = { title: string; text: string; path: string; fallbackUrl: string };

const noSubscribe = () => () => {};

/** The page URL as the reader sees it (works on preview domains too); the build-time URL on the server. */
function usePageUrl(path: string, fallbackUrl: string) {
  return useSyncExternalStore(
    noSubscribe,
    () => window.location.origin + path,
    () => fallbackUrl,
  );
}

function canNativeShare() {
  try {
    return typeof navigator !== "undefined" && typeof navigator.share === "function";
  } catch {
    return false;
  }
}

/**
 * Main share action. Without JS, or where the Web Share API is missing
 * (often in Instagram's in-app browser), it is a plain WhatsApp link.
 */
export function ShareButton({ title, text, path, fallbackUrl, className, children, from }: ShareProps & { className?: string; children: ReactNode; from?: string }) {
  const url = usePageUrl(path, fallbackUrl);
  return (
    <a
      href={whatsappHref(text, url)}
      className={className}
      {...ev("Share", { from })}
      onClick={async (e) => {
        if (!canNativeShare()) return; // follow the WhatsApp link
        e.preventDefault();
        try {
          await navigator.share({ title, text, url });
        } catch (err) {
          if ((err as DOMException)?.name !== "AbortError") window.location.href = whatsappHref(text, url);
        }
      }}
    >
      {children}
    </a>
  );
}

/** End-card row: native share (when the browser has it), WhatsApp, copy link, and the trip's PDF (or print). */
export function ShareRow({ title, text, path, fallbackUrl, pdf, pdfLabel = PDF_LABEL, trip }: ShareProps & { pdf: PdfInfo | null; pdfLabel?: string; trip: string }) {
  const url = usePageUrl(path, fallbackUrl);
  const native = useSyncExternalStore(noSubscribe, canNativeShare, () => false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // older in-app browsers: fall back to a temporary text field
      try {
        const field = document.createElement("textarea");
        field.value = url;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        ok = document.execCommand("copy");
        field.remove();
      } catch {
        ok = false;
      }
    }
    setCopied(ok ? "done" : "failed");
    window.setTimeout(() => setCopied("idle"), 2600);
  }

  const btn =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-base font-bold transition-[transform,background-color] duration-150 active:scale-[0.97]";
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2.5">
        {native && (
          <button type="button" className={`${btn} bg-sun text-ink hover:bg-[#ffdf6b]`} onClick={() => navigator.share({ title, text, url }).catch(() => {})} {...ev("Share", { from: "end card" })}>
            <Icon name="share" /> Share
          </button>
        )}
        <a href={whatsappHref(text, url)} {...ev("WhatsApp share", { from: "end card" })} className={`${btn} ${native ? "bg-paper text-ink hover:bg-white" : "bg-sun text-ink hover:bg-[#ffdf6b]"}`}>
          <Icon name="whatsapp" /> WhatsApp
        </a>
        <button type="button" className={`${btn} ${pdf ? "border-2 border-paper/70 text-paper hover:bg-paper/10" : "bg-paper text-ink hover:bg-white"}`} onClick={copy} {...ev("Copy link")}>
          <Icon name={copied === "done" ? "check" : "link"} /> {copied === "done" ? "Copied" : "Copy link"}
        </button>
        {pdf ? (
          <a {...pdfAttrs(pdf, "end card", trip)} className={`${btn} no-print bg-paper text-ink hover:bg-white`}>
            <Icon name="download" /> {pdfLabel}
          </a>
        ) : (
          <button type="button" className={`${btn} no-print border-2 border-paper/70 text-paper hover:bg-paper/10`} onClick={() => window.print()} {...ev("Save as PDF")}>
            <Icon name="print" /> Save as PDF
          </button>
        )}
      </div>
      <p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold text-paper">
        {copied === "done" && "Link copied. Paste it in your group chat."}
        {copied === "failed" && `Couldn't copy here. The link is ${url}`}
      </p>
    </div>
  );
}
