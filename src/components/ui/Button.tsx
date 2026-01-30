interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export function Button({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const base = "rounded-lg px-4 py-2 font-roboto text-base font-medium leading-[1.5] transition-all duration-200 ease-out active:scale-[0.98] sm:px-6 sm:text-[18px] disabled:opacity-50 disabled:active:scale-100";
  const variants = {
    primary: "bg-brand-yellow text-font-high-emphasis hover:bg-brand-yellow/90",
    secondary: "border-2 border-line text-font-high-emphasis hover:bg-font-high-emphasis hover:text-white",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
