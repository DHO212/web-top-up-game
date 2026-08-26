import { STEPS } from "@/lib/catalog";

export function HowSection() {
  return (
    <section
      id="how"
      className="border-t border-[var(--color-line)] bg-[var(--color-surface)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[640px]">
          <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
            Cara kerja
          </h2>
          <p className="mt-2 text-[14.5px] text-[var(--color-ink-2)]">
            Dari buka situs sampai Diamond nyangkut di akun kamu, rata-rata kurang dari satu menit.
          </p>
        </div>

        {/* Numbered rows. No card boxes. Hairline between rows, top border only on the group. */}
        <ol className="mt-10 grid grid-cols-1 border-t border-[var(--color-line)] md:grid-cols-2 md:border-t-0 md:gap-x-12">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-[64px_1fr] gap-4 border-b border-[var(--color-line)] py-7 md:border-b-0"
            >
              <span className="font-mono text-[12px] tracking-[0.18em] text-[var(--color-ink-3)]">
                {s.n}
              </span>
              <div>
                <h3 className="text-[18px] font-medium tracking-tight text-[var(--color-ink)]">
                  {s.title}
                </h3>
                <p className="mt-1.5 max-w-[44ch] text-[13.5px] leading-[1.55] text-[var(--color-ink-2)]">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
