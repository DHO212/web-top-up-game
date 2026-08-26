"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { FAQ } from "@/lib/catalog";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[var(--color-line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
              Pertanyaan yang sering ditanya
            </h2>
            <p className="mt-2 max-w-[40ch] text-[14.5px] text-[var(--color-ink-2)]">
              Tidak ketemu jawabannya? WhatsApp CS di 06.00 sampai 24.00 WIB.
            </p>
          </div>

          {/* Sparse list: one hairline between questions, not border-t + border-b on every row. */}
          <ul className="border-t border-[var(--color-line)]">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="border-b border-[var(--color-line)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-[15.5px] font-medium text-[var(--color-ink)]">
                      {item.q}
                    </span>
                    <CaretDown
                      size={14}
                      weight="bold"
                      className={`shrink-0 text-[var(--color-ink-3)] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="max-w-[60ch] pb-5 text-[13.5px] leading-[1.55] text-[var(--color-ink-2)]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
