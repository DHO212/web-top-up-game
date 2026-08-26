import { ArrowRight, PlayCircle } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { HeroSimulator } from "./HeroSimulator";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-20 sm:pt-24"
    >
      {/* Background grid + single accent wash. No AI mesh gradient. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(50% 35% at 85% 20%, rgba(45,107,255,0.18), transparent 70%), radial-gradient(40% 30% at 10% 80%, rgba(198,255,77,0.06), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Left column. Hero stack: eyebrow, headline, subtext, CTA. No tagline below CTAs. */}
        <div className="flex flex-col">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-accent-2)]">
            Top up otomatis, 24 jam
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--color-ink)] sm:text-[52px] lg:text-[64px]">
            Diamond masuk,
            <br />
            <span className="text-[var(--color-accent-2)]">bukan janji.</span>
          </h1>
          <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.55] text-[var(--color-ink-2)]">
            Top up Mobile Legends, Free Fire, PUBG Mobile, dan 60 game lain lewat QRIS atau e-wallet. Rata-rata 12 detik, bukti transfer lengkap.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#topup"
              className="group inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] px-5 text-[14px] font-medium text-[var(--color-accent-ink)] transition-transform duration-200 active:scale-[0.985]"
            >
              Mulai top up
              <ArrowRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#how"
              className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-surface)] px-4 text-[14px] text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-ink)]"
            >
              <PlayCircle size={16} weight="fill" />
              Lihat cara kerja
            </a>
          </div>

          {/* Sub-strip lives UNDER the hero, not inside it. Three short facts. */}
          <dl className="mt-10 grid max-w-[520px] grid-cols-3 divide-x divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {[
              { k: "12.4", u: "dtk", v: "Rata-rata proses" },
              { k: "2.1 jt", u: "pengguna", v: "Aktif tiap bulan" },
              { k: "99.7%", u: "sukses", v: "Transaksi 90 hari" },
            ].map((s) => (
              <div key={s.v} className="px-3 py-4 first:pl-0">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-ink-3)]">
                  {s.v}
                </dt>
                <dd className="mt-1 text-[20px] font-semibold tracking-tight text-[var(--color-ink)]">
                  {s.k}
                  <span className="ml-1 font-mono text-[10.5px] font-normal text-[var(--color-ink-3)]">
                    {s.u}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column. Real lifestyle photo + live simulator on top. */}
        <div className="relative flex justify-center lg:justify-end">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 overflow-hidden rounded-[28px]"
          >
            <Image
              src="https://picsum.photos/seed/rerate-hero-gaming-setup/900/1000"
              alt=""
              width={900}
              height={1000}
              priority
              className="h-full w-full object-cover opacity-40"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(160deg, rgba(10,12,16,0.7) 0%, rgba(10,12,16,0.92) 60%, rgba(10,12,16,0.98) 100%)",
              }}
            />
          </div>
          <HeroSimulator />
        </div>
      </div>
    </section>
  );
}
