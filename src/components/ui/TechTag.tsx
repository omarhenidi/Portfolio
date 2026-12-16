type TechTagProps = {
  children: React.ReactNode;
  className?: string;
};

export default function TechTag({ children, className = "" }: TechTagProps) {
  return (
    <span
      className={`border border-outline-variant/70 bg-surface-container-highest/80 px-3 py-1.5 font-mono text-tech-tag uppercase tracking-[0.04em] text-on-surface-variant transition-colors duration-300 ${className}`}
    >
      {children}
    </span>
  );
}
