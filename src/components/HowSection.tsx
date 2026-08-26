import Image from "next/image";
import { STEPS } from "@/lib/catalog";

export function HowSection() {
  return (
    <section
      id="how"
      className="border-t border-[var(--color-line)] bg-[var(--color-surface)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
              Cara kerja
            </h2>
            <p className="mt-2 max-w-[52ch] text-[14.5px] text-[var(--color-ink-2)]">
              Dari buka situs sampai Diamond nyangkut di akun kamu, rata-rata kurang dari satu menit.
            </p>
          </div>

          {/* Lifestyle photo strip. Real photo, not a fake screenshot. */}
          <div className="relative hidden h-[120px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] lg:block">
            <Image
              src="https://picsum.photos/seed/rerate-mobile-gamer-night/800/240"
              alt=""
              width={800}
              height={240}
              className="h-full w-full object-cover opacity-70"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, var(--color-surface) 0%, rgba(17,20,26,0.0) 30%, rgba(17,20,26,0.0) 70%, var(--color-surface) 100%)",
              }}
            />
            <div className="absolute bottom-2 right-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/70">
              Reference
            </div>
          </div>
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
