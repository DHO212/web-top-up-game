import { GameController, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { GAMES } from "@/lib/catalog";
import { formatIDR } from "@/lib/format";

const CATEGORIES = [
  { id: "MOBA", label: "MOBA", count: 18 },
  { id: "Battle Royale", label: "Battle Royale", count: 14 },
  { id: "RPG", label: "RPG", count: 11 },
  { id: "FPS", label: "FPS", count: 9 },
  { id: "Sports", label: "Sports", count: 4 },
  { id: "Casual", label: "Casual", count: 8 },
] as const;

export function GamesSection() {
  return (
    <section
      id="topup"
      className="border-t border-[var(--color-line)] bg-[var(--color-surface)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
              Pilih game kamu
            </h2>
            <p className="mt-2 max-w-[52ch] text-[14.5px] text-[var(--color-ink-2)]">
              Tap judulnya, pilih nominal, bayar. Diamond langsung masuk.
            </p>
          </div>

          <label className="flex h-11 w-full max-w-[360px] items-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-bg)] px-3 text-[13.5px] text-[var(--color-ink-3)] focus-within:border-[var(--color-accent)]">
            <MagnifyingGlass size={14} weight="bold" />
            <input
              type="search"
              placeholder="Cari Mobile Legends, Valorant, ..."
              className="h-full w-full bg-transparent text-[var(--color-ink)] placeholder:text-[var(--color-ink-3)] focus:outline-none"
            />
          </label>
        </div>

        {/* Category chips. Sparse, not every section has an eyebrow. This section uses one. */}
        <ul className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className="inline-flex h-8 items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-line)] bg-[var(--color-bg)] px-3 text-[12.5px] text-[var(--color-ink-2)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]"
              >
                <span>{c.label}</span>
                <span className="font-mono text-[10.5px] text-[var(--color-ink-3)]">
                  {c.count}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Game grid. Not three equal cards. 4-col on desktop, asymmetric coverage.
            Each card has a real colored swatch (not white-on-white). */}
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GAMES.map((g, i) => {
            const min = Math.min(...g.packages.map((p) => p.price));
            const max = Math.max(...g.packages.map((p) => p.price));
            return (
              <li key={g.id}>
                <a
                  href={`#order-${g.id}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-bg)] p-3 transition-colors hover:border-[var(--color-accent)]"
                >
                  <div
                    className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[10px]"
                    style={{ background: g.hue }}
                  >
                    <GameController
                      size={36}
                      weight="fill"
                      className="text-white/85"
                    />
                    <span className="absolute right-2 top-2 rounded-[6px] bg-black/35 px-1.5 py-0.5 font-mono text-[9.5px] text-white/85">
                      {g.category}
                    </span>
                    {i === 0 && (
                      <span className="absolute left-2 top-2 inline-flex h-5 items-center rounded-[6px] bg-[var(--color-pulse)] px-1.5 font-mono text-[9.5px] font-semibold text-[var(--color-bg)]">
                        Top pick
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[14px] font-medium text-[var(--color-ink)]">
                        {g.name}
                      </div>
                      <div className="font-mono text-[10.5px] text-[var(--color-ink-3)]">
                        {g.denomination}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-ink-3)]">
                        Mulai
                      </div>
                      <div className="font-mono text-[12.5px] text-[var(--color-ink-2)]">
                        {formatIDR(min)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 font-mono text-[10.5px] text-[var(--color-ink-3)]">
                    sampai {formatIDR(max)}
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex items-center justify-between text-[12.5px] text-[var(--color-ink-3)]">
          <span>Menampilkan 8 dari 64 game. Sisanya di pencarian.</span>
          <a
            href="#all-games"
            className="inline-flex items-center gap-1 text-[var(--color-accent-2)] hover:text-[var(--color-ink)]"
          >
            Lihat semua
          </a>
        </div>
      </div>
    </section>
  );
}
