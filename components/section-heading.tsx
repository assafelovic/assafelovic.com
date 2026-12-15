export function SectionHeading({
  children,
  className = "mb-4 mt-14 sm:mt-16",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`font-mono text-[15px] font-medium uppercase tracking-[0.12em] text-muted ${className}`}>
      {children}
    </h2>
  );
}
