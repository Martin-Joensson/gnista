import { Link } from "react-router";
import logo from "/favicon.svg";
import { NavLinks } from "./NavLinks";
import { BurgerMenu } from "./BurgerMenu";

export const Header = () => {
  return (
    <header className="bg-surface border-t-2 md:border-b-2 md:border-t-0 border-accent md:mb-10 fixed bottom-0 left-0 w-full md:sticky md:top-0 md:bottom-auto z-50">
      <div className="max-w-5xl flex items-center justify-between px-8 py-4 m-auto">
        <Link to="/">
          <h1
            aria-label="Gnista"
            className="flex items-center font-heading-1 font-bold text-pop text-[clamp(2rem,5vw,4rem)]"
          >
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              className="w-[1.25em] min-w-12 m-2 md:m-0 h-auto"
            />
            <span className="hidden md:block" aria-hidden="true">
              nista
            </span>
          </h1>
        </Link>

        <NavLinks
          className="gap-4 hidden md:flex"
          linkClassName="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-text"
        />

        {/* Link to Create post futher down the line */}
        <Link
          to="/inspiration"
          className="h-20 w-20 rotate-45 -translate-y-10 md:translate-y-10 flex items-center justify-center rounded-3xl bg-pop text-near-white hover:border-2 hover:cursor-pointer"
        >
          <svg
            viewBox="0 0 40 40"
            className="h-9 w-9 rotate-45"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="14"
              y="2"
              width="12"
              height="36"
              rx="6"
              fill="currentColor"
            />

            <rect
              x="2"
              y="14"
              width="36"
              height="12"
              rx="6"
              fill="currentColor"
            />
          </svg>
        </Link>
        <div className="md:hidden">
          <BurgerMenu />
        </div>
      </div>
    </header>
  );
};
