import { BrowserRouter } from "react-router";
import { Header } from "./components/Header";
import { ContentRoutes } from "./routes/ContentRoutes";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Header />
        <main className="grow p-4">
          <ContentRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
