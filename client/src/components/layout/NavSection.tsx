interface NavSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function NavSection({
  title,
  children,
}: NavSectionProps) {
  return (
    <section className="space-y-3">
      <p className="px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </p>

      <div className="space-y-2">
        {children}
      </div>
    </section>
  );
}