import { useParams } from "react-router";

export const InspirationDetailPage = () => {
  const { id } = useParams();

  return (
    <main>
      <h1>Inspiration detail</h1>
      <p>Post ID: {id}</p>
    </main>
  );
};
