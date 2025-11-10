import React, { useState } from "react";
import ModeModal from "./../components/modemodal";

const TrendPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Open modal */}
      <ModeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default TrendPage;
