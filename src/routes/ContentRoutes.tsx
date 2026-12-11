import { Routes, Route, BrowserRouter } from "react-router";
import { Home } from "../pages/Home";
import { InspirationPage } from "../pages/InspirationPage";
import { Styles } from "../pages/Styles";

export const ContentRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Nav */}
        <Route path="/" element={<Home />} />
        <Route path="/inspiration" element={<InspirationPage />} />
        <Route path="/styles" element={<Styles />} />
      </Routes>
    </BrowserRouter>
  );
};
