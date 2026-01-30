import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/features/ContactForm/ContactForm";
import { SocialLinks } from "@/components/features/ContactForm/SocialLinks";

export function Footer() {
  return (
    <footer id="contacts" className="relative mt-12 w-full scroll-mt-16 sm:mt-16 lg:mt-20">
      <div className="flex flex-col items-center gap-10 px-4 pb-8 pt-12 sm:gap-14 sm:px-6 sm:pt-20 md:px-12 lg:px-20 lg:pt-[160px]">
        <SectionTitle>Contacts</SectionTitle>

        <ContactForm />

        <div className="flex flex-col items-center gap-6 sm:gap-8">
          <SocialLinks />
          <p className="font-nunito text-[16px] leading-[1.36] text-font-medium-emphasis">
            Madelyn Torff 2021
          </p>
        </div>
      </div>

      <img
        src="/portfolio/footer-wave.svg"
        alt=""
        className="block w-full"
        style={{ aspectRatio: "1440/344" }}
        aria-hidden
      />
    </footer>
  );
}
