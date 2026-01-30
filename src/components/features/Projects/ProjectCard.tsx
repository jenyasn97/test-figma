interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
}

export function ProjectCard({
  title,
  description,
  imageSrc,
  imageAlt,
  imagePosition = "left",
}: ProjectCardProps) {
  const content = (
    <>
      <div className="flex flex-1 flex-col justify-center gap-4 px-6 py-8 sm:gap-6 sm:px-8 md:px-[50px]">
        <h3 className="font-playfair text-2xl font-bold leading-[1.5] text-font-high-emphasis sm:text-3xl lg:text-[40px]">
          {title}
        </h3>
        <p className="font-nunito text-base leading-[1.5] text-font-medium-emphasis sm:text-[18px]">
          {description}
        </p>
        <button
          type="button"
          className="w-fit rounded-[24px] border border-line px-6 py-2 font-roboto text-[18px] font-medium leading-[1.5] text-font-high-emphasis transition-all duration-200 ease-out hover:bg-font-high-emphasis hover:text-white active:scale-[0.98]"
        >
          View Project
        </button>
      </div>
      <div className="h-48 shrink-0 sm:h-64 md:h-80 lg:h-[524px] lg:w-[496px]">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />
      </div>
    </>
  );

  const isImageRight = imagePosition === "right";

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-project sm:rounded-[24px] ${
        isImageRight ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
    >
      {content}
    </article>
  );
}
