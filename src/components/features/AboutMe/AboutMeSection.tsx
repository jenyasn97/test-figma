import { Link } from "react-router-dom";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CONTACTS_GIRL } from "@/constants/images";

const ABOUT_TEXT =
  "Nisl arcu, scelerisque neque ut. Tincidunt amet, tempor duis tortor neque auctor dis ipsum. Pretium cras amet odio amet eleifend id sed cras sed. Aliquet risus posuere aliquet imperdiet sit.";

export function AboutMeSection() {
  return (
    <section className="flex flex-col gap-8 px-4 py-10 sm:gap-8 sm:px-6 sm:py-14 md:px-12 md:py-16 lg:flex-row lg:items-center lg:gap-4 lg:px-[120px] lg:py-20 xl:gap-2 2xl:gap-2">
      <div className="flex flex-1 flex-col gap-5 lg:max-w-[480px]">
        <SectionTitle align="left">About me</SectionTitle>
        <p className="font-nunito text-base leading-[1.5] text-font-high-emphasis sm:text-[18px] lg:text-[20px]">
          {ABOUT_TEXT}
        </p>
        <Link
          to="/contacts"
          className="mt-1 w-fit rounded-lg bg-brand-yellow px-6 py-2.5 text-center font-roboto text-base font-medium leading-[1.5] text-white transition-all duration-200 ease-out hover:bg-brand-yellow/90 active:scale-[0.98] sm:text-[18px]"
        >
          Resume
        </Link>
      </div>

      <div className="relative flex flex-1 items-center justify-center lg:justify-end lg:pl-0 xl:pl-0">
        <div className="relative h-[260px] w-[260px] overflow-hidden rounded-full bg-brand-yellow sm:h-[320px] sm:w-[320px] lg:h-[400px] lg:w-[400px]">
          <img
            src={CONTACTS_GIRL}
            alt="Madelyn Torff"
            className="h-full w-full object-cover object-top"
            width={400}
            height={400}
          />
        </div>
      </div>
    </section>
  );
}
