import { useState } from "react";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contacts", label: "Contacts" },
];

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      {open ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      )}
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header-gradient absolute left-0 right-0 top-0 z-10 flex h-14 items-center justify-between px-4 sm:px-8 md:px-12 lg:px-[120px]">
      <a
        href="#about"
        onClick={closeMenu}
        className="font-comfortaa text-base font-bold leading-[1.8] text-font-high-emphasis transition-colors duration-200 ease-out hover:text-brand-yellow sm:text-[18px]"
      >
        Madelyn Torff
      </a>

      {/* Desktop nav — паддинги всегда, чтобы не сдвигать layout */}
      <nav className="hidden md:flex md:flex-wrap md:justify-end md:gap-8 lg:gap-12">
        {navItems.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="rounded-md px-3 py-1.5 font-raleway text-sm font-medium leading-[1.56] text-font-high-emphasis transition-all duration-200 ease-out hover:bg-white/90 hover:text-brand-yellow sm:text-[18px]"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Burger — показываем до md (768px) */}
      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-font-high-emphasis transition-colors duration-200 ease-out hover:bg-gray-200/80 hover:text-brand-yellow md:hidden"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
      >
        <BurgerIcon open={menuOpen} />
      </button>

      {/* Mobile overlay menu — до md */}
      <div
        className={`fixed inset-0 top-14 z-20 bg-gray/95 backdrop-blur-sm transition-opacity duration-300 ease-out md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-6 px-6 py-8">
          {navItems.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              className="rounded-md px-3 py-2 font-raleway text-xl font-medium leading-[1.56] text-font-high-emphasis transition-all duration-200 ease-out hover:bg-white/20 hover:text-brand-yellow"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
