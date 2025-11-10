import React, { useEffect, useState, useRef } from "react";
import CBTTrendChart from "../components/TimeTrends/CBTTrendChart";
import AEEGRightTrendChart from "../components/TimeTrends/AEEGRightTrendChart";
import AEEGLeftTrendChart from "../components/TimeTrends/AEEGLeftTrendChart";
import AEEGCrossTrendChart from "../components/TimeTrends/AEEGCrossTrendChart";
import EEGTrendChart from "../components/TimeTrends/EEGTrendChart";
import ImpedanceTrendChart from "../components/TimeTrends/ImpedienceTrendChart";
import ModeModal from "../components/modemodal";

const LayoutTrendSelect: React.FC = () => {
  const [cbtData, setCbtData] = useState<any[]>([]);
  const [eegData, setEegData] = useState<any[]>([]);
  const [eegLineData, setEegLineData] = useState<any[]>([]);
  const [impedanceData, setImpedanceData] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [positions, setPositions] = useState<{ [key: string]: string[] }>({ aEEG: [] });
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [zoomStart, setZoomStart] = useState(0);
  const [zoomEnd, setZoomEnd] = useState(1);
  const playbackRef = useRef<NodeJS.Timeout | null>(null);

  // --- Generate fake data ---
  const generateCBTData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T18:00:00.000Z").getTime();
    for (let i = 0; i < 100; i++) {
      data.push({
        timestamp: new Date(baseTime + i * 120000).toISOString(),
        right_min: 34.2 + Math.random() * 1.5 + Math.sin(i * 0.2) * 0.3,
        left_min: 34.0 + Math.random() * 1.6 + Math.cos(i * 0.15) * 0.4,
      });
    }
    return data;
  };

  const generateEEGData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T11:51:37.535Z").getTime();
    for (let i = 0; i < 500; i++) {
      const currentTime = baseTime + i * 20;
      const val = () => parseFloat((5 + Math.random() * 40).toFixed(1));
      data.push({
        timestamp: new Date(currentTime).toISOString(),
        right_min: val(),
        right_max: val(),
        left_min: val(),
        left_max: val(),
        cross_min: val(),
        cross_max: val(),
      });
    }
    return data;
  };

  const generateEEGLineData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T11:51:37.535Z").getTime();
    for (let i = 0; i < 500; i++) {
      const currentTime = baseTime + i * 20;
      const eegValue = 50 + Math.sin(i * 0.1) * 30;
      data.push({
        timestamp: new Date(currentTime).toISOString(),
        eeg_value: eegValue,
      });
    }
    return data;
  };

  const generateImpedanceData = () => {
    const data = [];
    const baseTime = new Date("2025-09-21T11:51:37.535Z").getTime();
    for (let i = 0; i < 10; i++) {
      const currentTime = baseTime + i * 15000;
      data.push({
        timestamp: new Date(currentTime).toISOString(),
        impedance_value: 5 + Math.random() * 5,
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

  // --- Playback Simulation ---
  useEffect(() => {
    if (isPlaying && startTime && endTime && currentTime! < endTime) {
      playbackRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (!prev) return prev;
          const next = prev + 1000;
          if (next >= endTime) {
            setIsPlaying(false);
            return endTime;
          }
          return next;
        });
      }, 1000);
    } else if (playbackRef.current) {
      clearInterval(playbackRef.current);
      playbackRef.current = null;
    }
    return () => playbackRef.current && clearInterval(playbackRef.current);
  }, [isPlaying, startTime, endTime, currentTime]);

  // --- Modal Apply Handler ---
  const handleApplyLayout = (config: {
    selectedModes: string[];
    positions: { [key: string]: string[] };
    startTime: string;
    endTime: string;
  }) => {
    const start = new Date(config.startTime).getTime();
    const end = new Date(config.endTime).getTime();
    if (start >= end) {
      alert("End time must be after start time");
      return;
    }

    setSelectedModes(config.selectedModes);
    setPositions(config.positions);
    setStartTime(start);
    setEndTime(end);
    setCurrentTime(start);
    setIsModalOpen(false);
  };

  const formatTimeLabel = (time: number | null) => {
    if (!time) return "--:--:--";
    const date = new Date(time);
    return date.toLocaleTimeString("en-US", { hour12: false });
  };

  return (
    <div className="bg-[#0D0D0D] text-white min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <span className="text-sm">
          Time Range:{" "}
          {formatTimeLabel(startTime)} - {formatTimeLabel(endTime)}
        </span>
        <button
  onClick={() => setIsModalOpen(true)}
  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:scale-[1.03]"
>
  Configure Layout
</button>

      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        {selectedModes.length === 0 ? (
         <div className="flex justify-center items-center min-h-screen ">
  <div className="bg-[#111]  text-gray-400 text-lg text-center">
    No trends have been selected
  </div>
</div>

        ) : (
          <>
            {selectedModes.includes("CBT") && cbtData.length > 0 && (
              <CBTTrendChart
                cbtData={cbtData}
                isPlaying={isPlaying}
                togglePlayPause={() => setIsPlaying(!isPlaying)}
                currentTime={currentTime!}
                startTime={startTime!}
                endTime={endTime!}
                handleSliderChange={() => {}}
                formatTimeLabel={formatTimeLabel}
              />
            )}

            {selectedModes.includes("aEEG") &&
              positions["aEEG"]?.includes("Right") && (
                <AEEGRightTrendChart
                  eegData={eegData}
                  zoomLevel={zoomLevel}
                  setZoomLevel={setZoomLevel}
                  zoomStart={zoomStart}
                  setZoomStart={setZoomStart}
                  zoomEnd={zoomEnd}
                  setZoomEnd={setZoomEnd}
                  isPlaying={isPlaying}
                  togglePlayPause={() => setIsPlaying(!isPlaying)}
                  currentTime={currentTime!}
                  startTime={startTime!}
                  endTime={endTime!}
                  handleSliderChange={() => {}}
                  formatTimeLabel={formatTimeLabel}
                />
              )}

            {selectedModes.includes("aEEG") &&
              positions["aEEG"]?.includes("Left") && (
                <AEEGLeftTrendChart
                  eegData={eegData}
                  zoomLevel={zoomLevel}
                  setZoomLevel={setZoomLevel}
                  zoomStart={zoomStart}
                  setZoomStart={setZoomStart}
                  zoomEnd={zoomEnd}
                  setZoomEnd={setZoomEnd}
                  isPlaying={isPlaying}
                  togglePlayPause={() => setIsPlaying(!isPlaying)}
                  currentTime={currentTime!}
                  startTime={startTime!}
                  endTime={endTime!}
                  handleSliderChange={() => {}}
                  formatTimeLabel={formatTimeLabel}
                />
              )}

            {selectedModes.includes("EEG") && eegLineData.length > 0 && (
              <EEGTrendChart
                eegLineData={eegLineData}
                isPlaying={isPlaying}
                togglePlayPause={() => setIsPlaying(!isPlaying)}
                currentTime={currentTime!}
                startTime={startTime!}
                endTime={endTime!}
                handleSliderChange={() => {}}
                formatTimeLabel={formatTimeLabel}
              />
            )}

            {selectedModes.includes("Impedance") && impedanceData.length > 0 && (
              <ImpedanceTrendChart
                impedanceData={impedanceData}
                isPlaying={isPlaying}
                togglePlayPause={() => setIsPlaying(!isPlaying)}
                currentTime={currentTime!}
                startTime={startTime!}
                endTime={endTime!}
                handleSliderChange={() => {}}
                formatTimeLabel={formatTimeLabel}
              />
            )}
          </>
        )}
      </div>

      {/* Modal */}
      <ModeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onApply={handleApplyLayout}
      />
    </div>
  );
};

export default LayoutTrendSelect;
