import { useNavigate } from "react-router";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home</h1>

      <button
        className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-near-black"
        onClick={() => navigate("/inspiration")}
      >
        Inspirations
      </button>

      <button
        className="hover:bg-contrast hover:cursor-pointer border-2 border-sage px-4 py-1 rounded-2xl bg-surface text-near-black"
        onClick={() => navigate("/styles")}
      >
        Styles
      </button>
    </div>
  );
};
