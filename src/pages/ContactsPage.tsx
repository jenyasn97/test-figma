import { Container } from "@/components/layout/Container";
import { AppHeader } from "@/components/layout/AppHeader";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AboutMeSection } from "@/components/features/AboutMe/AboutMeSection";
import { ContactForm } from "@/components/features/ContactForm/ContactForm";
import { SocialLinks } from "@/components/features/ContactForm/SocialLinks";

export function ContactsPage() {
  return (
    <main className="min-h-screen w-full bg-gray font-nunito">
      <div className="relative min-h-screen">
        <AppHeader />

        <div className="pt-14">
          <Container>
            <AboutMeSection />

            <section
              id="contacts"
              className="flex flex-col items-center gap-10 px-4 pb-16 pt-20 sm:gap-14 sm:px-6 sm:pt-24 md:px-12 md:pt-28 lg:gap-16 lg:px-20 lg:pt-32"
            >
              <SectionTitle>Contacts</SectionTitle>

              <div className="w-full max-w-[400px] transition-opacity duration-300">
                <ContactForm />
              </div>

              <div className="flex flex-col items-center gap-8 sm:gap-10">
                <SocialLinks />
                <p className="font-nunito text-[16px] leading-[1.36] text-font-medium-emphasis">
                  Madelyn Torff 2021
                </p>
              </div>
            </section>

            <img
              src="/portfolio/footer-wave.svg"
              alt=""
              className="block w-full"
              style={{ aspectRatio: "1440/344" }}
              aria-hidden
            />
          </Container>
        </div>
      </div>
    </main>
  );
}
