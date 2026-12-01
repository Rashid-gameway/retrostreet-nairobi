export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-ink px-4 pb-12 pt-10 text-snow md:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-5xl uppercase md:text-7xl">{title}</h1>
        {subtitle && <p className="mt-2 text-snow/70">{subtitle}</p>}
        <div className="mt-4 h-1 w-20 bg-brand" />
      </div>
    </section>
  );
}
