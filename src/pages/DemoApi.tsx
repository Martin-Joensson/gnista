import Greet from "../components/Greet";
import TestFetch from "../components/TestFetch";

const response = await fetch("/api/health");
const data = await response.json();

export const DemoApi = () => {
  return (
    <div>
      <p>{JSON.stringify(data)}</p>
      <TestFetch />
      <Greet />
    </div>
  );
};
