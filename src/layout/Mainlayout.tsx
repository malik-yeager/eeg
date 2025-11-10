import React from "react";
import { Outlet } from "react-router-dom";
import Topbar from "../components/topbar";
import Sidebar from "../components/sidebar";

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden">
      {/* Topbar */}
      <Topbar />

      {/* Sidebar + Page Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-white text-gray-900">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;