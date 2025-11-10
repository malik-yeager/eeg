import { AlertTriangle, Wifi, HelpCircle } from "lucide-react";

const Topbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-800 bg-[#212121] w-full">
      <div className="flex h-14 items-center justify-between px-6 text-white">
        {/* Left: App Name */}
        <div className="text-lg font-bold tracking-wide">Revive BFM</div>
        <div className="text-base font-medium items-center ">Parker</div>

        {/* Right: Icons */}
        <div className="flex space-x-6">
          {/* Alerts */}
          <div
            className="relative flex items-center gap-2 p-2 hover:bg-gray-800 rounded-md transition cursor-pointer"
            aria-label="Alerts"
          >
            <AlertTriangle className="w-5 h-5 text-white" />
            <span>Alerts</span>
          </div>

          {/* Network */}
          <div
            className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded-md transition cursor-pointer"
            aria-label="Network"
          >
            <Wifi className="w-5 h-5" />
            <span>Network</span>
          </div>

          {/* Help */}
          <div
            className="flex items-center gap-2 p-2 hover:bg-gray-800 rounded-md transition cursor-pointer"
            aria-label="Help"
          >
            <HelpCircle className="w-5 h-5" />
            <span>Help</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
