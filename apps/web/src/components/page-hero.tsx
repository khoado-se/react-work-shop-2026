import { NavLink } from "react-router-dom";

type PageHeroProps = {
  title: string;
  backgroundImageSrc: string;
  showLogo?: boolean;
};

export function PageHero({
  title,
  backgroundImageSrc,
  showLogo = true,
}: PageHeroProps) {
  return (
    <section className="relative grid min-h-[316px] place-items-center overflow-hidden">
      <img
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        src={backgroundImageSrc}
      />
      <div className="absolute inset-0 bg-white/50 backdrop-blur-[3px]" />
      <div className="relative text-center">
        {showLogo ? (
          <img
            alt=""
            aria-hidden="true"
            className="mx-auto mb-1 h-[77px] w-[77px] object-contain"
            src="/images/common/common-01.png"
          />
        ) : null}
        <h1 className="text-[48px] font-medium leading-[1.2]">{title}</h1>
        <p className="mt-3 inline-flex items-center gap-2 text-base font-medium">
          <NavLink to="/">Home</NavLink>
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
          <span className="font-light">{title}</span>
        </p>
      </div>
    </section>
  );
}