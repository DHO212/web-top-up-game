"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowsLeftRight, CheckCircle, Lightning } from "@phosphor-icons/react/dist/ssr";
import { GAMES } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";

const SEQUENCE = [
  { game: "mlbb", amount: 706, price: 169000 },
  { game: "gi", amount: 980, price: 249000 },
  { game: "ff", amount: 1450, price: 209000 },
  { game: "pubgm", amount: 1800, price: 399000 },
];

function gameMeta(id: string) {
  return GAMES.find((g) => g.id === id);
}

export function HeroSimulator() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SEQUENCE.length), 2800);
    return () => clearInterval(t);
  }, [reduce]);

  const step = SEQUENCE[index];
  const game = gameMeta(step.game);
  if (!game) return null;

  return (
    <div className="relative w-full max-w-[420px]">
      {/* Soft glow behind the card. Single accent, not AI purple. */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[28px] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 50% at 30% 30%, rgba(45,107,255,0.35), transparent 70%)",
        }}
      />

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)]">
        {/* Card header */}
        <div className="flex items-center justify-between border-b border-[var(--color-line)] px-4 py-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden
              className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-pulse)]"
            />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ink-2)]">
              Live order
            </span>
          </div>
          <span className="font-mono text-[10.5px] text-[var(--color-ink-3)]">
            #{(8310247 + index * 113).toString()}
          </span>
        </div>

        <motion.div
          key={index}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 p-4"
        >
          <div className="flex items-center gap-3">
            <div
              className="grid h-10 w-10 place-items-center rounded-[10px] text-[11px] font-semibold"
              style={{ background: game.hue, color: "var(--color-ink)" }}
            >
              {game.short}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[14px] font-medium text-[var(--color-ink)]">
                {game.name}
              </div>
              <div className="font-mono text-[11px] text-[var(--color-ink-3)]">
                User ID 3129845 (1234)
              </div>
            </div>
          </div>

          <div className="rounded-[12px] border border-[var(--color-line)] bg-[var(--color-surface-2)] p-3">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-ink-3)]">
                  {game.denomination}
                </div>
                <div className="mt-0.5 text-[22px] font-semibold tracking-tight text-[var(--color-ink)]">
                  {step.amount.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-ink-3)]">
                  Bayar
                </div>
                <div className="mt-0.5 font-mono text-[14px] text-[var(--color-ink)]">
                  {formatIDR(step.price)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[12px] text-[var(--color-ink-2)]">
            <span className="inline-flex items-center gap-1.5">
              <Lightning size={13} weight="fill" className="text-[var(--color-accent-2)]" />
              QRIS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ArrowsLeftRight size={12} weight="bold" />
              <span className="font-mono text-[var(--color-ink-3)]">12.4 dtk</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle size={13} weight="fill" className="text-[var(--color-pulse)]" />
              Sukses
            </span>
          </div>
        </motion.div>

        {/* Progress hairline across the bottom of the card. Single hairline, not a row. */}
        <div className="h-px w-full bg-[var(--color-line)]" />
        <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-[var(--color-ink-3)]">
          <span>Server Asia</span>
          <span className="font-mono">rerate.id/live</span>
        </div>
      </div>
    </div>
  );
}
