import { NavLink } from "react-router-dom";

type NavigationLink = {
  to: string;
  label: string;
  end?: boolean;
};

const navigationLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] satisfies NavigationLink[];

function getNavClassName(isActive: boolean) {
  return isActive ? "text-[#b88e2f]" : "hover:text-[#b88e2f]";
}

export function Header() {
  return (
    <header className="bg-white">
      <nav className="mx-auto flex min-h-[100px] w-[min(1286px,calc(100%-32px))] items-center justify-between gap-6">
        <NavLink
          className="flex shrink-0 items-center gap-[5px] leading-none"
          to="/"
        >
          <img
            alt="Furniro logo"
            className="h-8 w-[50px] object-contain"
            src="/images/common/common-01.png"
          />
          <span className="font-['Montserrat','Poppins',sans-serif] text-[34px] font-bold">
            Furniro
          </span>
        </NavLink>

        <div className="hidden items-center gap-[66px] text-base font-medium lg:flex">
          {navigationLinks.map((item) => (
            <NavLink
              className={({ isActive }) => getNavClassName(isActive)}
              end={item.end}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1 text-black sm:gap-3">
          <button
            aria-label="Account"
            className="grid h-10 w-10 place-items-center hover:text-[#b88e2f]"
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M20 21a8 8 0 0 0-16 0" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
          <button
            aria-label="Search"
            className="grid h-10 w-10 place-items-center hover:text-[#b88e2f]"
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <button
            aria-label="Wishlist"
            className="grid h-10 w-10 place-items-center hover:text-[#b88e2f]"
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </button>
          <NavLink
            aria-label="Cart"
            className="grid h-10 w-10 place-items-center hover:text-[#b88e2f]"
            to="/cart"
          >
            <svg
              aria-hidden="true"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M6 8h15l-2 9H8L6 8Z" />
              <path d="M6 8 5 4H2" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}