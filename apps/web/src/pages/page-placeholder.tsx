import { PageHero } from "../components/page-hero";

type PagePlaceholderProps = {
  title: string;
  description: string;
  heroImageSrc: string;
};

export function PagePlaceholder({
  title,
  description,
  heroImageSrc,
}: PagePlaceholderProps) {
  return (
    <>
      <PageHero backgroundImageSrc={heroImageSrc} title={title} />
      <main className="mx-auto flex w-full max-w-5xl items-center px-4 py-16 md:px-6">
        <section className="grid gap-3">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            Furniro Workshop
          </p>
          <h2 className="text-3xl font-semibold text-zinc-950">{title}</h2>
          <p className="max-w-2xl text-base leading-7 text-zinc-600">{description}</p>
        </section>
      </main>
    </>
  );
}
