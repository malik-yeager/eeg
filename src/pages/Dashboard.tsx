import React, { useEffect, useState } from "react";
import CBTChart from "../components/charts/CBTchart";
import AEEGRightChart from "../components/charts/AEEGRightchart";
import AEEGLeftChart from "../components/charts/AEEGLeftchart";
import AEEGCrossChart from "../components/charts/AEEGCrosschart";
import EEGChart from "../components/charts/EEGchart";
import ImpedanceChart from "../components/charts/Impedencechart";
import LayoutModal from "../components/LayoutModal";

const Dashboard: React.FC = () => {
  const [cbtData, setCbtData] = useState([]);
  const [eegData, setEegData] = useState([]);
  const [eegLineData, setEegLineData] = useState([]);
  const [impedanceData, setImpedanceData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [positions, setPositions] = useState<{ [key: string]: string[] }>({});
  const [impedance, setImpedance] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [zoomStart, setZoomStart] = useState(0);
  const [zoomEnd, setZoomEnd] = useState(1);

  const generateCBTData = () => {
    const data = [];
    for (let i = 0; i < 100; i++) {
      data.push({
        timestamp: `2025-09-21T${18 + Math.floor(i / 30)}:${(i * 2) % 60 < 10 ? "0" : ""}${(i * 2) % 60}:00`,
        sequence: 1835 + i * 2,
        right_min: 34.2 + Math.random() * 1.5 + Math.sin(i * 0.2) * 0.3,
        left_min: 34.0 + Math.random() * 1.6 + Math.cos(i * 0.15) * 0.4,
        is_historic: false,
      });
    }
    return data;
  };

  const generateEEGData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T11:51:37.535");
    for (let i = 0; i < 1000; i++) {
      const currentTime = new Date(baseTime.getTime() + i * 20);
      const rightMin = 5 + Math.random() * 40;
      const rightMax = rightMin + 20 + Math.random() * (100 - rightMin - 20);
      const leftMin = 5 + Math.random() * 35;
      const leftMax = leftMin + 15 + Math.random() * (100 - leftMin - 15);
      const crossMin = 8 + Math.random() * 30;
      const crossMax = crossMin + 25 + Math.random() * (100 - crossMin - 25);
      data.push({
        timestamp: currentTime.toISOString(),
        timestamp_ms: currentTime.getTime(),
        sequence: 523 + i,
        right_min: parseFloat(rightMin.toFixed(1)),
        right_max: parseFloat(rightMax.toFixed(1)),
        left_min: parseFloat(leftMin.toFixed(1)),
        left_max: parseFloat(leftMax.toFixed(1)),
        cross_min: parseFloat(crossMin.toFixed(1)),
        cross_max: parseFloat(crossMax.toFixed(1)),
        is_historic: false,
      });
    }
    return data;
  };

  const generateEEGLineData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T11:51:37.535");
    for (let i = 0; i < 750; i++) {
      const currentTime = new Date(baseTime.getTime() + i * 20);
      const timeSeconds = i * 0.02;
      const eegValue =
        50 + Math.sin(timeSeconds * 2) * 30 + Math.cos(timeSeconds * 1.5) * 20 + Math.random() * 8;
      data.push({
        timestamp: currentTime.toISOString(),
        time_seconds: timeSeconds,
        sequence: 1001 + i,
        eeg_value: Math.max(0, Math.min(100, parseFloat(eegValue.toFixed(1)))),
        is_historic: false,
      });
    }
    return data;
  };

  const generateImpedanceData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T11:51:37.535");
    for (let i = 0; i < 5; i++) {
      const currentTime = new Date(baseTime.getTime() + i * 15000);
      const timeSeconds = i * 15;
      const impedanceValue = 5 + Math.sin(timeSeconds * 0.05) * 5 + Math.random() * 5;
      data.push({
        timestamp: currentTime.toISOString(),
        time_seconds: timeSeconds,
        sequence: 2001 + i,
        impedance_value: Math.max(0, Math.min(50, parseFloat(impedanceValue.toFixed(1)))),
        is_historic: false,
      });
    }
    return data;
  };

  useEffect(() => {
    setCbtData(generateCBTData());
    setEegData(generateEEGData());
    setEegLineData(generateEEGLineData());
    setImpedanceData(generateImpedanceData());
  }, []);

  const handleApplyLayout = (config: { selectedModes: string[], positions: { [key: string]: string[] }, impedance: boolean }) => {
    setSelectedModes(config.selectedModes);
    setPositions(config.positions);
    setImpedance(config.impedance);
  };

  return (
    <div className="bg-[#0D0D0D] text-white min-h-screen flex">
      <div className="flex-1 p-4">
        <div className="rounded-lg p-3 mb-4 flex justify-between items-center">
          <span>Start Time: Jun 23, 2023 6:35 pm</span>
          <div className="flex gap-3">
            <div
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 px-3 py-1 rounded text-white text-sm cursor-pointer hover:bg-blue-700 transition-colors"
            >
              Configure Layout
            </div>
            <div className="bg-red-600 px-3 py-1 rounded text-white text-sm">
              Stop Monitoring
            </div>
          </div>
        </div>
        {selectedModes.length === 0 && !impedance && (
  <div className="text-center text-gray-400 text-lg mt-10">
    <div className="bg-[#0D0D0D] p-60 rounded-lg ">
    No Trends have been selected
  </div>
  </div>
)}
        {selectedModes.includes("CBT") && <CBTChart cbtData={cbtData} />}
        {selectedModes.includes("aEEG") && positions["aEEG"]?.includes("Right") && (
          <AEEGRightChart
            eegData={eegData}
            zoomLevel={zoomLevel}
            setZoomLevel={setZoomLevel}
            zoomStart={zoomStart}
            setZoomStart={setZoomStart}
            zoomEnd={zoomEnd}
            setZoomEnd={setZoomEnd}
          />
        )}
        {selectedModes.includes("aEEG") && positions["aEEG"]?.includes("Left") && (
          <AEEGLeftChart
            eegData={eegData}
            zoomLevel={zoomLevel}
            setZoomLevel={setZoomLevel}
            zoomStart={zoomStart}
            setZoomStart={setZoomStart}
            zoomEnd={zoomEnd}
            setZoomEnd={setZoomEnd}
          />
        )}
        {selectedModes.includes("aEEG") && positions["aEEG"]?.includes("Cross") && (
          <AEEGCrossChart
            eegData={eegData}
            zoomLevel={zoomLevel}
            setZoomLevel={setZoomLevel}
            zoomStart={zoomStart}
            setZoomStart={setZoomStart}
            zoomEnd={zoomEnd}
            setZoomEnd={setZoomEnd}
          />
        )}
        {selectedModes.includes("EEG") && <EEGChart eegLineData={eegLineData} />}
        {impedance && <ImpedanceChart impedanceData={impedanceData} />}
        <LayoutModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onApply={handleApplyLayout}
        />
      </div>
    </div>
  );
};

export default Dashboard;