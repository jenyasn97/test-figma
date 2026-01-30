interface SectionTitleProps {
  children: React.ReactNode;
  align?: "left" | "center";
}

export function SectionTitle({ children, align = "center" }: SectionTitleProps) {
  return (
    <div
      className={`flex flex-col gap-2 ${
        align === "left" ? "items-start" : "items-center"
      }`}
    >
      <h2 className="font-playfair text-2xl font-bold leading-[1.5] text-font-high-emphasis md:text-4xl lg:text-[48px]">
        {children}
      </h2>
      <div className="h-1 w-16 rounded-sm bg-brand-yellow md:w-[100px]" />
    </div>
  );
}
