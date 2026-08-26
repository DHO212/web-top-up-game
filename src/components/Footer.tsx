import { GameController } from "@phosphor-icons/react/dist/ssr";

const COLS = [
  {
    title: "Top up",
    items: [
      "Mobile Legends",
      "Free Fire",
      "PUBG Mobile",
      "Genshin Impact",
      "Valorant",
      "Daftar lengkap",
    ],
  },
  {
    title: "Pembayaran",
    items: ["QRIS", "DANA", "OVO", "GoPay", "Virtual Account", "Alfamart"],
  },
  {
    title: "Bantuan",
    items: [
      "Cara order",
      "Status transaksi",
      "Refund",
      "Hubungi CS",
      "WhatsApp 06.00-24.00 WIB",
    ],
  },
  {
    title: "Perusahaan",
    items: ["Tentang ReRate", "Karier", "Blog", "Press kit", "Syarat & ketentuan"],
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--color-line)] bg-[var(--color-bg)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.2fr_2.8fr]">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--color-ink)]"
            >
              <span
                aria-hidden
                className="grid h-7 w-7 place-items-center rounded-[8px] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
              >
                <GameController size={16} weight="fill" />
              </span>
              ReRate
            </a>
            <p className="mt-4 max-w-[28ch] text-[13px] text-[var(--color-ink-2)]">
              Top up game otomatis, bayar pakai QRIS. Server Asia, CS 18 jam sehari.
            </p>
            <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ink-3)]">
              PT ReRate Digital Indonesia
            </p>
            <p className="mt-1 font-mono text-[10.5px] text-[var(--color-ink-3)]">
              NPWP 47.281.093.5-021.000
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((col) => (
              <div key={col.title}>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ink-3)]">
                  {col.title}
                </div>
                <ul className="mt-3 space-y-2 text-[13px] text-[var(--color-ink-2)]">
                  {col.items.map((it) => (
                    <li key={it}>
                      <a className="hover:text-[var(--color-ink)]" href="#">
                        {it}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-line)] pt-6 text-[12px] text-[var(--color-ink-3)] sm:flex-row sm:items-center">
          <span>ReRate terdaftar di Kominfo PSE KPD 1029384756. PCI DSS level 1.</span>
          <span className="font-mono">© 2026 ReRate.id</span>
        </div>
      </div>
    </footer>
  );
}
