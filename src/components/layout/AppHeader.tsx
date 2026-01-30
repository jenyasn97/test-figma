import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "About", end: true },
  { to: "/#projects", label: "Projects", end: false },
  { to: "/contacts", label: "Contacts", end: true },
];

function MobileNavLink({
  to,
  label,
  end,
  onClick,
}: {
  to: string;
  label: string;
  end: boolean;
  onClick: () => void;
}) {
  const location = useLocation();
  const isHashLink = to.startsWith("/#");
  const isActive = isHashLink
    ? location.pathname === "/" && location.hash === to.replace("/", "")
    : (end && location.pathname === to) || (!end && location.pathname.startsWith(to));

  const baseClass =
    "px-3 py-2 pb-1 font-raleway text-xl font-medium leading-[1.56] text-font-high-emphasis transition-colors duration-200 ease-out border-b-2 border-transparent hover:border-font-high-emphasis";
  const activeClass = "border-font-high-emphasis";

  return (
    <Link to={to} onClick={onClick} className={`${baseClass} ${isActive ? activeClass : ""}`}>
      {label}
    </Link>
  );
}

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

function NavLinkContent({ to, label, end }: { to: string; label: string; end: boolean }) {
  const location = useLocation();
  const isHashLink = to.startsWith("/#");

  const baseClass =
    "px-3 py-1.5 pb-0.5 font-raleway text-sm font-medium leading-[1.56] text-font-high-emphasis transition-colors duration-200 ease-out border-b-2 border-transparent hover:border-font-high-emphasis sm:text-[18px]";
  const activeClass = "border-font-high-emphasis";

  if (isHashLink) {
    const hash = to.replace("/", "");
    const isActive = location.pathname === "/" && location.hash === hash;
    return (
      <Link to={to} className={`${baseClass} ${isActive ? activeClass : ""}`}>
        {label}
      </Link>
    );
  }
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `${baseClass} ${isActive ? activeClass : ""}`}
    >
      {label}
    </NavLink>
  );
}

export function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (menuOpen) {
      overlay.removeAttribute("inert");
    } else {
      overlay.setAttribute("inert", "");
    }
  }, [menuOpen]);

  return (
    <header className="header-gradient absolute left-0 right-0 top-0 z-10 flex h-14 items-center justify-between px-4 sm:px-8 md:px-12 lg:px-[120px]">
      <Link
        to="/"
        onClick={closeMenu}
        className="font-comfortaa text-base font-bold leading-[1.8] text-font-high-emphasis transition-colors duration-200 ease-out hover:text-brand-yellow sm:text-[18px]"
      >
        Madelyn Torff
      </Link>

      <nav className="hidden md:flex md:flex-wrap md:justify-end md:gap-8 lg:gap-12">
        {navItems.map(({ to, label, end }) => (
          <NavLinkContent key={to} to={to} label={label} end={end} />
        ))}
      </nav>

      <button
        ref={burgerRef}
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-font-high-emphasis transition-colors duration-200 ease-out hover:bg-gray-200/80 hover:text-brand-yellow md:hidden"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
      >
        <BurgerIcon open={menuOpen} />
      </button>

      <div
        ref={overlayRef}
        className={`fixed inset-0 top-14 z-20 bg-gray/95 backdrop-blur-sm transition-opacity duration-300 ease-out md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-6 px-6 py-8">
          {navItems.map(({ to, label, end }) => (
            <MobileNavLink key={to} to={to} label={label} end={end} onClick={closeMenu} />
          ))}
        </nav>
      </div>
    </header>
  );
}
