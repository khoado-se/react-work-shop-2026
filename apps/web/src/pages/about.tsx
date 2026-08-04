import { PageHero } from "../components/page-hero";

const values = [
  {
    title: "Premium Material",
    description: "Durable surfaces and textiles made for daily use.",
  },
  {
    title: "Room Collections",
    description: "Coordinated pieces for fast and confident styling.",
  },
  {
    title: "Reliable Support",
    description: "Delivery, warranty, and care help when you need it.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero backgroundImageSrc="/images/home/home-20.png" title="About" />

      <section className="py-20">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-12 lg:grid-cols-2">
          <img
            alt="Furniro showroom"
            className="h-[520px] w-full rounded-[10px] object-cover"
            src="/images/home/home-07.jpg"
          />
          <div>
            <p className="mb-3 font-semibold tracking-[3px] text-[#b88e2f]">Furniro Studio</p>
            <h2 className="mb-6 text-[42px] font-bold leading-tight">
              Designed around calm, useful rooms.
            </h2>
            <p className="mb-5 leading-8 text-[#898989]">
              Furniro brings together room-ready furniture, soft materials, and simple
              silhouettes inspired by the original interior commerce design.
            </p>
            <p className="leading-8 text-[#898989]">
              The collection covers living, dining, bedroom, and decorative essentials
              with consistent quality and support.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f9f1e7] py-16">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 md:grid-cols-3">
          {values.map((value) => (
            <article className="bg-white p-8" key={value.title}>
              <h3 className="mb-3 text-2xl font-semibold">{value.title}</h3>
              <p className="text-[#898989]">{value.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}