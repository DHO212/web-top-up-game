import Image from "next/image";
import { TESTIMONIALS } from "@/lib/catalog";

// Real-feeling portrait placeholders. Picsum seeded with the testimonial name
// so the same person keeps the same face across renders.
function avatarSeed(name: string) {
  return encodeURIComponent(`rerate-${name.toLowerCase().replace(/\s+/g, "-")}`);
}

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="border-t border-[var(--color-line)] bg-[var(--color-surface)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <h2 className="max-w-[640px] text-[28px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[36px]">
          Dipakai pemain, bukan robot
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li
              key={t.name}
              className="flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-bg)] p-5"
            >
              <blockquote className="text-[15px] leading-[1.55] text-[var(--color-ink)]">
                {`"${t.quote}"`}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-line)] pt-4">
                <Image
                  src={`https://picsum.photos/seed/${avatarSeed(t.name)}/96/96`}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border border-[var(--color-line)] object-cover"
                />
                <div className="text-[12.5px]">
                  <div className="font-medium text-[var(--color-ink)]">{t.name}</div>
                  <div className="text-[var(--color-ink-3)]">{t.role}</div>
                </div>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
