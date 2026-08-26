import { ArrowRight, ChatCircleDots } from "@phosphor-icons/react/dist/ssr";

export function CtaSection() {
  return (
    <section
      id="start"
      className="border-t border-[var(--color-line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 sm:p-12"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-90"
            style={{
              background:
                "radial-gradient(60% 80% at 100% 0%, rgba(45,107,255,0.22), transparent 60%)",
            }}
          />
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <h2 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--color-ink)] sm:text-[40px]">
                Pesan pertama kamu.
                <br />
                <span className="text-[var(--color-ink-2)]">Cuma butuh 30 detik.</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[14.5px] text-[var(--color-ink-2)]">
                Tidak ada formulir panjang. Tidak ada verifikasi email. Pilih game, ketik ID, bayar, selesai.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href="#order"
                className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] px-5 text-[14px] font-medium text-[var(--color-accent-ink)] active:scale-[0.985]"
              >
                Mulai sekarang
                <ArrowRight size={14} weight="bold" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-line)] bg-[var(--color-bg)] px-4 text-[14px] text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
              >
                <ChatCircleDots size={16} weight="fill" />
                Tanya CS
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
