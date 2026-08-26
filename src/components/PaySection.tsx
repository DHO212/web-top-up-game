import { PAYMENT_METHODS } from "@/lib/catalog";

export function PaySection() {
  const groups = Array.from(new Set(PAYMENT_METHODS.map((m) => m.group)));

  return (
    <section
      id="pay"
      className="border-t border-[var(--color-line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
              Bayar pakai apa pun
            </h2>
            <p className="mt-2 max-w-[40ch] text-[14.5px] text-[var(--color-ink-2)]">
              QRIS, e-wallet, virtual account, atau tunai di gerai. Tidak ada biaya admin yang nyembunyi di langkah akhir.
            </p>
            <ul className="mt-6 space-y-2 text-[13px] text-[var(--color-ink-2)]">
              {groups.map((g) => (
                <li key={g} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-2)]" />
                  {g}
                </li>
              ))}
            </ul>
          </div>

          {/* Method chips grouped by family. No border-t + border-b on every row. */}
          <div className="space-y-7">
            {groups.map((g) => {
              const items = PAYMENT_METHODS.filter((m) => m.group === g);
              return (
                <div key={g}>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ink-3)]">
                    {g}
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {items.map((m) => (
                      <li key={m.id}>
                        <span className="inline-flex h-9 items-center rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-3 text-[13px] text-[var(--color-ink)]">
                          {m.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
