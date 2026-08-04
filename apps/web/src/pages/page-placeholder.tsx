type PagePlaceholderProps = {
  title: string;
  description: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-4 py-10 md:px-6">
      <section className="grid gap-3">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          Furniro Workshop
        </p>
        <h1 className="text-3xl font-semibold text-zinc-950">{title}</h1>
        <p className="max-w-2xl text-base leading-7 text-zinc-600">{description}</p>
      </section>
    </main>
  );
}
