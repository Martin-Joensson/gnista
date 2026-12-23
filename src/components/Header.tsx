import { Link } from "react-router";
import logo from "../../public/favicon.svg";
import { NavLinks } from "./NavLinks";
import { BurgerMenu } from "./BurgerMenu";

export const Header = () => {
  return (
    <header className="bg-surface mb-10">
      <div className="max-w-5xl flex items-center justify-between px-8 py-4 m-auto">
        <h1 className="text-fluid-2xl font-heading-1 font-bold text-pop flex items-center ">
          <img src={logo} alt="" className="w-20" />
          <span className="">nista</span>
        </h1>
        <BurgerMenu />
        <NavLinks
          className="flex gap-4"
          linkClassName="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-text"
        />
        <Link
          to="/inspiration"
          className="h-20 w-20 rotate-45 translate-y-10 flex items-center justify-center rounded-3xl bg-pop text-near-white hover:bg-pop/85 hover:cursor-pointer"
        >
          <svg
            viewBox="0 0 40 40"
            className="h-9 w-9 rotate-45 hover:animate-spin"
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
      </div>
    </header>
  );
};
