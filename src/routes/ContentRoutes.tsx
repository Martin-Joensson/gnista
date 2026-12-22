import { Routes, Route, BrowserRouter } from "react-router";
import { Home } from "../pages/Home";
import { InspirationPage } from "../pages/InspirationPage";
import { Styles } from "../pages/Styles";
import { InspirationDetailPage } from "../pages/InspirationDetailPage";
import { DemoApi } from "../pages/DemoApi";

export const ContentRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Nav */}
        <Route path="/" element={<Home />} />
        <Route path="/inspiration" element={<InspirationPage />} />
        <Route path="/inspirations/:id" element={<InspirationDetailPage />} />
        <Route path="/styles" element={<Styles />} />
        <Route path="/demo-api" element={<DemoApi />} />
      </Routes>
    </BrowserRouter>
  );
};
