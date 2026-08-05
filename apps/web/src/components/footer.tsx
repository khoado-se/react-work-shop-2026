import { NavLink } from "react-router-dom";

const siteLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const helpLinks = ["Payment Options", "Returns", "Privacy Policies"] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#d9d9d9] bg-white pt-12">
      <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-10 pb-12 md:gap-14 lg:grid-cols-[2fr_1fr_1fr_2fr]">
        <div>
          <h2 className="mb-12 text-2xl font-bold">Furniro.</h2>
          <p className="max-w-[285px] text-[#898989]">
            400 University Drive Suite 200 Coral Gables, FL 33134 USA
          </p>
        </div>

        <div>
          <h3 className="mb-10 text-[#898989]">Links</h3>
          <div className="grid gap-9 text-base font-medium">
            {siteLinks.map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-10 text-[#898989]">Help</h3>
          <div className="grid gap-9 text-base font-medium">
            {helpLinks.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-10 text-[#898989]">Newsletter</h3>
          <form className="flex gap-3" onSubmit={(event) => event.preventDefault()}>
            <input
              aria-label="Email address"
              className="min-w-0 flex-1 border-b border-black py-1 text-sm outline-none"
              placeholder="Enter Your Email Address"
              type="email"
            />
            <button className="border-b border-black py-1 text-sm font-medium uppercase" type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto w-[min(1240px,calc(100%-32px))] border-t border-[#d9d9d9] py-9 text-base">
        2023 furino. All rights reserved
      </div>
    </footer>
  );
}