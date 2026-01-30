import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/features/Hero/Hero";
import { Projects } from "@/components/features/Projects/Projects";
import { Footer } from "@/components/layout/Footer";
import { useScrollToHash } from "@/hooks/useScrollToHash";

export function HomePage() {
  useScrollToHash();

  return (
    <main className="min-h-screen w-full bg-gray pt-0 font-nunito">
      <Container>
        <Hero />
        <Projects />
        <Footer />
      </Container>
    </main>
  );
}
