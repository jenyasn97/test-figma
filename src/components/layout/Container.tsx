interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1920px] overflow-x-hidden ${className}`}>
      {children}
    </div>
  );
}
