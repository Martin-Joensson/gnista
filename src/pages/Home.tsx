import { Link } from "react-router";
import DidYouKnow from "../components/DidYouKnow";


export const Home = () => {
  return (
    <div>
      <h1>Home</h1>

      <DidYouKnow />

      <Link to="/inspiration">
        <button className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-near-black">
          Inspirations
        </button>
      </Link>

      <Link to="/styles">
        <button className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-near-black">
          Styles
        </button>
      </Link>

      <Link to="/demo-api">
        <button className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-near-black">
          Demo API
        </button>
      </Link>
    </div>
  );
};
