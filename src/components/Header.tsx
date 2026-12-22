import { Link } from "react-router";
import logo from "../../public/favicon.svg";

export const Header = () => {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-surface">
      <h1 className="text-fluid-2xl font-heading-1 font-bold text-pop flex items-center ">
        <img src={logo} alt="" className="w-10" />
        nista
      </h1>

      <nav className="flex gap-4">
        <Link
          to="/"
          className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-text"
        >
          Home
        </Link>

        <Link
          to="/styles"
          className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-text"
        >
          Styles
        </Link>

        <Link
          to="/inspiration"
          className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-text"
        >
          About
        </Link>
        <Link
          to="/inspiration"
          className="p-10 h-10 w-10 aspect-square items-center justify-center translate-y-10 rotate-45 flex  font-heading-1  hover:bg-pop/85 hover:cursor-pointer border-2 border-pop rounded-2xl bg-pop text-near-white"
        >
          <span className="text-5xl -rotate-45">+</span>
        </Link>
      </nav>
    </header>
  );
};
