import { NavLink } from "react-router-dom";

type PageHeroProps = {
  title: string;
  backgroundImageSrc: string;
};

export function PageHero({ title, backgroundImageSrc }: PageHeroProps) {
  return (
    <section className="relative grid min-h-[316px] place-items-center overflow-hidden">
      <img
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        src={backgroundImageSrc}
      />
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[1px]" />
      <div className="relative text-center">
        <img
          alt=""
          aria-hidden="true"
          className="mx-auto mb-1 h-12 w-12 object-contain"
          src="/images/common/common-01.png"
        />
        <h1 className="text-5xl font-medium">{title}</h1>
        <p className="mt-3 font-medium">
          <NavLink to="/">Home</NavLink>
          <span className="mx-1">&gt;</span>
          <span className="font-light">{title}</span>
        </p>
      </div>
    </section>
  );
}