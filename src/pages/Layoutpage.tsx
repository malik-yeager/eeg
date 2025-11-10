import React, { useState } from "react";
import LayoutModal from "../components/LayoutModal";

const LayoutPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className="h-screen w-screen bg-gray-800 flex items-center justify-center">
      {/* The modal opens automatically */}
      <LayoutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default LayoutPage;
