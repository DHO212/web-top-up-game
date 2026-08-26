import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { GamesSection } from "@/components/GamesSection";
import { OrderSection } from "@/components/OrderSection";
import { HowSection } from "@/components/HowSection";
import { PaySection } from "@/components/PaySection";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="text-[var(--color-ink)]">
      <Nav />
      <Hero />
      <GamesSection />
      <OrderSection />
      <HowSection />
      <PaySection />
      <Testimonials />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}
