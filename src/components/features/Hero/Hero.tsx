import { Link } from "react-router-dom";
import { AppHeader } from "@/components/layout/AppHeader";
import { HERO_IMAGE } from "@/constants/images";

export function Hero() {
  return (
    <section id="about" className="relative scroll-mt-16">
      {/* Desktop: hero с жёлтым фоном, без обрезки */}
      <div className="relative hidden min-h-[500px] lg:block lg:min-h-[629px]">
        <div className="absolute left-0 top-0 h-full w-1/2 bg-gray" />
        <div className="absolute right-0 top-0 flex min-h-[629px] w-1/2 items-stretch justify-end">
          <img
            src="/portfolio/hero-decor.svg"
            alt=""
            width={720}
            height={629}
            className="h-full max-h-[629px] w-auto min-w-0 object-contain object-right"
          />
        </div>
      </div>

      <AppHeader />

      {/* Intro content */}
      <div className="relative flex w-full flex-col px-4 pb-8 pt-24 sm:px-8 sm:pt-28 md:px-12 md:pt-32 lg:absolute lg:left-0 lg:top-[111px] lg:max-w-[50%] lg:px-[120px] lg:pb-16 lg:pt-0">
        <div className="flex max-w-[486px] flex-col gap-3">
          <p className="font-nunito text-lg font-bold uppercase leading-[1.36] text-brand-yellow sm:text-[20px]">
            UI/UX Designer
          </p>
          <div className="flex flex-col gap-4 sm:gap-8">
            <h1 className="font-playfair text-3xl font-bold leading-[1.2] text-gray-1 sm:text-4xl md:text-5xl lg:text-[64px]">
              Hello,  my name is Madelyn Torff
            </h1>
            <p className="font-nunito text-base leading-[1.5] text-gray-3 sm:text-lg lg:text-[24px]">
              Short text with details about you, what you do or your professional career. You can add
              more information on the about page.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="rounded-lg bg-brand-yellow px-6 py-2 text-center font-roboto text-base font-medium leading-[1.5] text-font-high-emphasis transition-all duration-200 ease-out hover:bg-brand-yellow/90 active:scale-[0.98] sm:text-[18px]"
              >
                Projects
              </a>
              <Link
                to="/contacts"
                className="rounded-lg border-2 border-line px-6 py-2 text-center font-roboto text-base font-medium leading-[1.5] text-font-high-emphasis transition-all duration-200 ease-out hover:bg-font-high-emphasis hover:text-white active:scale-[0.98] sm:text-[18px]"
              >
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet: картинка девушки без обрезки */}
      <div className="relative flex min-h-[280px] w-full items-center justify-center overflow-visible py-6 sm:min-h-[350px] lg:hidden">
        <img
          src={HERO_IMAGE}
          alt="Madelyn Torff"
          width={408}
          height={612}
          className="h-auto max-h-[320px] w-auto max-w-full object-contain object-center sm:max-h-[400px]"
        />
      </div>
    </section>
  );
}
