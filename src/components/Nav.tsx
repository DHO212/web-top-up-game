import { GameController, MagnifyingGlass, User } from "@phosphor-icons/react/dist/ssr";

const NAV = [
  { label: "Top up", href: "#topup" },
  { label: "Cara kerja", href: "#how" },
  { label: "Pembayaran", href: "#pay" },
  { label: "Pertanyaan", href: "#faq" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-bg)]/85 backdrop-blur">
      <nav
        aria-label="Utama"
        className="mx-auto flex h-16 max-w-[1280px] items-center gap-6 px-5 sm:px-8"
      >
        <a
          href="#top"
          className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--color-ink)]"
        >
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-[8px] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
          >
            <GameController size={16} weight="fill" />
          </span>
          ReRate
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[13.5px] text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-ink)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <label className="hidden h-9 items-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-3 text-[12.5px] text-[var(--color-ink-3)] sm:flex">
            <MagnifyingGlass size={14} weight="bold" />
            <span>Cari game</span>
            <span className="ml-2 rounded border border-[var(--color-line)] px-1 font-mono text-[10.5px] text-[var(--color-ink-3)]">
              /
            </span>
          </label>
          <a
            href="#account"
            className="flex h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-3 text-[12.5px] text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-ink)]"
          >
            <User size={14} weight="bold" />
            <span className="hidden sm:inline">Masuk</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
