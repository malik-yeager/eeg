import { Home, Settings, BarChart, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <Home size={26} />, label: "Home", path: "/" },
    // { icon: <BarChart size={26} />, label: "TrendSelect", path: "/trendselect" },
    // { icon: <Activity size={26} />, label: "Activity", path: "/layoutselect" },
    { icon: <Settings size={26} />, label: "Settings", path: "/timetrends" },
  ];

  return (
    <div className="flex h-screen">
      <div className="w-18 bg-[#212121] text-white flex flex-col items-center py-6 space-y-6">
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center w-12 h-12 hover:bg-gray-800 rounded-lg cursor-pointer"
            onClick={() => navigate(item.path)}
          >
            {item.icon}
          </div>
        ))}
      </div>
    </div>
  );
}
