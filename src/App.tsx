import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/Mainlayout";
import Dashboard from "./pages/Dashboard";
import TrendPage from "./pages/trendselector";
import LayoutPage from "./pages/Layoutpage";
import LayoutTrendSelect from "./pages/LayoutTrendSelect";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="trendselect" element={<TrendPage />} />
        <Route path="layoutselect" element={<LayoutPage />} />
        <Route path="timetrends" element={<LayoutTrendSelect />} />
      </Route>
    </Routes>
  );
};

export default App;
