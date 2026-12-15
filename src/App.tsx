import InspirationViewCards from "./components/InspirationViewCards";
import data from "../data/mock-data.json";
import TestPreprocess from "./components/TestPreprocess";

function App() {
  const posts = data.inspirationPosts;

  return (
    <>
      <div className="flex flex-col gap-4 m-4">
        <h1 className="font-heading-1 text-5xl">Styles</h1>
        <h2 className="font-heading-1 text-4xl">Heading 1 - Bagel Fat One</h2>
        <h3 className="font-heading-2 text-3xl">Heading 2 - Arvo</h3>
        <h4 className="font-heading-3 text-2xl">Heading 3 - Arvo</h4>
        <h5 className="font-heading-3 text-xl">Heading 4 - Arvo</h5>
        <p>Body - Poppins</p>
      </div>
      <div className="*:p-4">
        <p className="bg-pop">Pop</p>
        <p className="bg-accent">Accent</p>
        <p className="bg-contrast">Contrast</p>
        <p className="bg-surface">Surface</p>
        <p className="bg-gnista-orange">Gnista Orange</p>
        <p className="bg-gnista-blue text-near-black">Gnista Blue</p>
        <p className="bg-surface-beige">Surface Beige</p>
        <p className="bg-surface-charcoal">Surface Charcoal</p>
        <p className="bg-near-black text-near-white">Near Black</p>
        <p className="bg-dark-background text-near-white">Dark Background</p>
        <p className="bg-near-white text-near-black">Near White</p>
        <p className="bg-light-background text-near-black">Light Background</p>
      </div>
      <InspirationViewCards posts={posts} />
      <TestPreprocess />
    </>
  );
}

export default App;
