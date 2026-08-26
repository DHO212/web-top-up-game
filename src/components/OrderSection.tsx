"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  CheckCircle,
  Lightning,
  ShieldCheck,
  Warning,
} from "@phosphor-icons/react/dist/ssr";
import { GAMES } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";

type Stage = "choose" | "verify" | "pay" | "done";

export function OrderSection() {
  const reduce = useReducedMotion();
  const [gameId, setGameId] = useState<string>(GAMES[0].id);
  const [pkgIdx, setPkgIdx] = useState<number>(2);
  const [userId, setUserId] = useState<string>("");
  const [zoneId, setZoneId] = useState<string>("");
  const [verified, setVerified] = useState<boolean | null>(null);
  const [pay, setPay] = useState<string>("qris");
  const [stage, setStage] = useState<Stage>("choose");

  const game = useMemo(() => GAMES.find((g) => g.id === gameId)!, [gameId]);
  const pkg = game.packages[pkgIdx] ?? game.packages[0];

  function fakeVerify() {
    if (!userId) {
      setVerified(false);
      return;
    }
    setVerified(true);
    setStage("pay");
  }

  return (
    <section
      id="order"
      className="border-t border-[var(--color-line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          {/* Left: form */}
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
              Pesan sekarang
            </h2>
            <p className="mt-2 max-w-[44ch] text-[14.5px] text-[var(--color-ink-2)]">
              Empat langkah. Tidak ada halaman yang nyasar. Tidak ada pop-up yang minta install app.
            </p>

            <ol className="mt-6 flex flex-wrap gap-2 text-[12px] text-[var(--color-ink-3)]">
              {(
                [
                  { id: "choose", label: "Pilih paket" },
                  { id: "verify", label: "Masukkan ID" },
                  { id: "pay", label: "Bayar" },
                  { id: "done", label: "Selesai" },
                ] as { id: Stage; label: string }[]
              ).map((s, i) => {
                const order: Stage[] = ["choose", "verify", "pay", "done"];
                const active = order.indexOf(stage) >= i;
                return (
                  <li
                    key={s.id}
                    className={`inline-flex h-7 items-center gap-2 rounded-[var(--radius-pill)] border px-3 ${
                      active
                        ? "border-[var(--color-accent)] text-[var(--color-ink)]"
                        : "border-[var(--color-line)] text-[var(--color-ink-3)]"
                    }`}
                  >
                    <span className="font-mono text-[10.5px]">{i + 1}</span>
                    {s.label}
                  </li>
                );
              })}
            </ol>

            <AnimatePresence mode="wait">
              {stage === "choose" && (
                <motion.div
                  key="choose"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 space-y-5"
                >
                  <Field label="Game">
                    <select
                      value={gameId}
                      onChange={(e) => {
                        setGameId(e.target.value);
                        setPkgIdx(0);
                      }}
                      className="h-11 w-full appearance-none rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-3 text-[14px] text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
                    >
                      {GAMES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <fieldset>
                    <legend className="mb-2 text-[12px] uppercase tracking-[0.14em] text-[var(--color-ink-3)]">
                      Paket {game.denomination}
                    </legend>
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {game.packages.map((p, i) => {
                        const active = i === pkgIdx;
                        return (
                          <li key={p.amount}>
                            <button
                              type="button"
                              onClick={() => setPkgIdx(i)}
                              className={`flex w-full flex-col items-start rounded-[var(--radius-control)] border p-3 text-left transition-colors ${
                                active
                                  ? "border-[var(--color-accent)] bg-[var(--color-surface)]"
                                  : "border-[var(--color-line)] bg-[var(--color-bg)] hover:border-[var(--color-ink-3)]"
                              }`}
                            >
                              <span className="text-[15px] font-semibold text-[var(--color-ink)]">
                                {p.amount.toLocaleString("id-ID")} {game.unit}
                              </span>
                              <span className="mt-0.5 font-mono text-[11px] text-[var(--color-ink-2)]">
                                {formatIDR(p.price)}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </fieldset>

                  <button
                    type="button"
                    onClick={() => setStage("verify")}
                    className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] px-5 text-[14px] font-medium text-[var(--color-accent-ink)] active:scale-[0.985]"
                  >
                    Lanjut
                  </button>
                </motion.div>
              )}

              {stage === "verify" && (
                <motion.div
                  key="verify"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.4fr_0.6fr]">
                    <Field
                      label="User ID"
                      hint="Disalin dari profil game kamu."
                    >
                      <input
                        inputMode="numeric"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        placeholder="3129845"
                        className="h-11 w-full rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-3 font-mono text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-3)] focus:border-[var(--color-accent)] focus:outline-none"
                      />
                    </Field>
                    <Field
                      label="Zone ID"
                      hint="(1234) di belakang nama."
                    >
                      <input
                        inputMode="numeric"
                        value={zoneId}
                        onChange={(e) => setZoneId(e.target.value)}
                        placeholder="1234"
                        className="h-11 w-full rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-3 font-mono text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-3)] focus:border-[var(--color-accent)] focus:outline-none"
                      />
                    </Field>
                  </div>

                  {verified === false && (
                    <p className="inline-flex items-center gap-2 text-[12.5px] text-[#ff7a7a]">
                      <Warning size={14} weight="fill" />
                      User ID wajib diisi.
                    </p>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={fakeVerify}
                      className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] px-5 text-[14px] font-medium text-[var(--color-accent-ink)] active:scale-[0.985]"
                    >
                      Verifikasi
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage("choose")}
                      className="text-[13px] text-[var(--color-ink-2)] underline-offset-4 hover:underline"
                    >
                      Kembali
                    </button>
                  </div>
                </motion.div>
              )}

              {stage === "pay" && (
                <motion.div
                  key="pay"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 space-y-5"
                >
                  <fieldset>
                    <legend className="mb-2 text-[12px] uppercase tracking-[0.14em] text-[var(--color-ink-3)]">
                      Metode bayar
                    </legend>
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {[
                        "qris",
                        "dana",
                        "ovo",
                        "gopay",
                        "shopeepay",
                        "bca",
                      ].map((id) => {
                        const active = pay === id;
                        return (
                          <li key={id}>
                            <button
                              type="button"
                              onClick={() => setPay(id)}
                              className={`flex h-11 w-full items-center justify-center rounded-[var(--radius-control)] border text-[13px] uppercase tracking-[0.1em] transition-colors ${
                                active
                                  ? "border-[var(--color-accent)] bg-[var(--color-surface)] text-[var(--color-ink)]"
                                  : "border-[var(--color-line)] bg-[var(--color-bg)] text-[var(--color-ink-2)] hover:border-[var(--color-ink-3)]"
                              }`}
                            >
                              {id}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </fieldset>

                  <button
                    type="button"
                    onClick={() => setStage("done")}
                    className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] px-5 text-[14px] font-medium text-[var(--color-accent-ink)] active:scale-[0.985]"
                  >
                    Bayar {formatIDR(pkg.price)}
                  </button>
                </motion.div>
              )}

              {stage === "done" && (
                <motion.div
                  key="done"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
                >
                  <div className="flex items-center gap-2 text-[var(--color-pulse)]">
                    <CheckCircle size={18} weight="fill" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em]">
                      Order dibuat
                    </span>
                  </div>
                  <div className="mt-3 text-[20px] font-semibold tracking-tight text-[var(--color-ink)]">
                    {pkg.amount.toLocaleString("id-ID")} {game.unit} untuk {game.short}
                  </div>
                  <p className="mt-2 text-[13px] text-[var(--color-ink-2)]">
                    Selesaikan pembayaran dalam 15 menit. Struk digital dikirim ke email setelah bayar.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setStage("choose");
                        setVerified(null);
                        setUserId("");
                        setZoneId("");
                      }}
                      className="inline-flex h-9 items-center rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-bg)] px-3 text-[12.5px] text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
                    >
                      Buat order baru
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: live summary. Real component, not a fake screenshot. */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ink-3)]">
                Ringkasan
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div
                  className="grid h-9 w-9 place-items-center rounded-[8px] text-[11px] font-semibold"
                  style={{ background: game.hue, color: "var(--color-ink)" }}
                >
                  {game.short}
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[var(--color-ink)]">
                    {game.name}
                  </div>
                  <div className="font-mono text-[10.5px] text-[var(--color-ink-3)]">
                    {pkg.amount.toLocaleString("id-ID")} {game.unit}
                  </div>
                </div>
              </div>

              <dl className="mt-5 space-y-2 text-[13px]">
                <Row k="Harga">
                  {formatIDR(pkg.price)}
                </Row>
                <Row k="Biaya admin">{formatIDR(0)}</Row>
                <Row k="Total bayar" emphasis>
                  {formatIDR(pkg.price)}
                </Row>
              </dl>

              <div className="mt-5 flex items-center gap-2 rounded-[10px] border border-[var(--color-line)] bg-[var(--color-bg)] p-3 text-[12px] text-[var(--color-ink-2)]">
                <ShieldCheck size={14} weight="fill" className="text-[var(--color-accent-2)]" />
                Pembayaran diproses Payment Gateway Indonesia. PCI DSS level 1.
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-[var(--color-line)] bg-[var(--color-bg)] p-3 text-[12px] text-[var(--color-ink-2)]">
                <Lightning size={14} weight="fill" className="text-[var(--color-pulse)]" />
                Estimasi masuk 12.4 detik setelah bayar.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] text-[var(--color-ink-2)]">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1.5 block text-[11.5px] text-[var(--color-ink-3)]">
          {hint}
        </span>
      )}
    </label>
  );
}

function Row({
  k,
  children,
  emphasis,
}: {
  k: string;
  children: React.ReactNode;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-[var(--color-ink-3)]">{k}</dt>
      <dd
        className={
          emphasis
            ? "font-mono text-[15px] font-semibold text-[var(--color-ink)]"
            : "font-mono text-[13px] text-[var(--color-ink-2)]"
        }
      >
        {children}
      </dd>
    </div>
  );
}
