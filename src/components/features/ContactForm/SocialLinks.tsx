export function SocialLinks() {
  // Спрайт 192×48, 3 иконки по 64px. Масштаб под контейнер: mobile 40px, desktop 48px
  const icons = [
    { title: "Instagram", pos: "0" },
    { title: "LinkedIn", pos: "-40px" },
    { title: "Email", pos: "-80px" },
  ];

  return (
    <nav
      className="flex items-center justify-center gap-4 overflow-visible sm:gap-6"
      aria-label="Социальные сети"
    >
      {icons.map(({ title, pos }) => (
        <a
          key={title}
          href="#contacts"
          className="block h-10 min-h-[40px] w-10 min-w-[40px] shrink-0 overflow-visible transition-all duration-200 ease-out hover:opacity-80 active:scale-95 sm:h-12 sm:min-h-[48px] sm:w-12 sm:min-w-[48px]"
          title={title}
          style={{
            backgroundImage: "url(/portfolio/footer-icons.svg)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "120px 30px",
            backgroundPosition: `${pos} center`,
          }}
        />
      ))}
    </nav>
  );
}
