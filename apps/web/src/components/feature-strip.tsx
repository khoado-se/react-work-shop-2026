import { type ReactNode } from "react";

type FeatureItem = {
  title: string;
  description: string;
  icon: ReactNode;
};

const featureItems: FeatureItem[] = [
  {
    title: "High Quality",
    description: "crafted from top materials",
    icon: (
      <svg
        className="h-12 w-12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
        <path d="M6 5H4v2a4 4 0 0 0 4 4M18 5h2v2a4 4 0 0 1-4 4M12 13v4M9 21h6M8 17h8" />
      </svg>
    ),
  },
  {
    title: "Warranty Protection",
    description: "Over 2 years",
    icon: (
      <svg
        className="h-12 w-12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path d="M20 7 10 17l-5-5" />
        <path d="M21 12a9 9 0 1 1-3-6.7" />
      </svg>
    ),
  },
  {
    title: "Free Shipping",
    description: "Order over 150 $",
    icon: (
      <svg
        className="h-12 w-12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7" cy="19" r="2" />
        <circle cx="17" cy="19" r="2" />
      </svg>
    ),
  },
  {
    title: "24 / 7 Support",
    description: "Dedicated support",
    icon: (
      <svg
        className="h-12 w-12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path d="M4 12a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-2" />
        <path d="M6 12v4H4v-4h2ZM20 12v4h-2v-4h2ZM15 19a3 3 0 0 1-6 0" />
      </svg>
    ),
  },
];

export function FeatureStrip() {
  return (
    <section className="bg-[#faf3ea] py-[38px]">
      <div className="mx-auto grid w-[min(1334px,calc(100%-32px))] gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {featureItems.map((item) => (
          <article className="flex items-center gap-3 text-[#242424]" key={item.title}>
            {item.icon}
            <div>
              <h3 className="text-[25px] font-semibold leading-tight">{item.title}</h3>
              <p className="text-xl font-medium text-[#898989]">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
