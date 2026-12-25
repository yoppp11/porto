"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

const EMAIL = "yopinur040903@gmail.com";

export default function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 4000);
  };

  return (
    <section id="contact" className="border-b border-ink/20">
      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading index="05" title="Contact" />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="min-w-0 lg:col-span-8">
            <p className="max-w-[24ch] font-display text-3xl leading-tight sm:text-4xl md:text-5xl">
              Have a role or a project in mind? Email is the fastest way to reach me.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-block max-w-full font-display text-xl underline decoration-accent decoration-2 underline-offset-[0.35em] transition-colors [overflow-wrap:anywhere] hover:text-accent sm:text-3xl md:text-4xl"
            >
              {EMAIL}
            </a>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-11 items-center border border-ink px-5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper active:translate-y-px"
              >
                {copyState === "copied" ? "Copied" : "Copy email address"}
              </button>
              <p role="status" aria-live="polite" className="text-sm text-ink-soft">
                {copyState === "copied"
                  ? "Email address copied to clipboard."
                  : copyState === "error"
                    ? "Could not copy automatically. Select the address and copy it."
                    : ""}
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-3 lg:col-start-10">
            <p className="font-display text-base italic text-ink-soft">Elsewhere</p>
            <ul className="mt-3 divide-y divide-ink/15 border-y border-ink/15 text-sm">
              <li>
                <a
                  href="https://github.com/yoppp11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between gap-4 transition-colors hover:text-accent"
                >
                  <span>GitHub</span>
                  <span className="text-ink-soft">yoppp11</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/yofi-nurkolifah-807977270/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between gap-4 transition-colors hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <span className="text-ink-soft">Yofi Nurkolifah</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
            <p className="mt-6 font-display text-base italic text-ink-soft">Based in Indonesia.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
