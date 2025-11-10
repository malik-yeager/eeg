import React, { useState } from "react";
import { X, Clock, Settings } from "lucide-react";

interface ModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (config: { selectedModes: string[], positions: { [key: string]: string[] }, startTime: string, endTime: string }) => void;
}

const ModeModal: React.FC<ModeModalProps> = ({ isOpen, onClose, onApply }) => {
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [positions, setPositions] = useState<{ [key: string]: string[] }>({ aEEG: [] });
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const toggleMode = (mode: string) => {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
    if (mode === "aEEG" && selectedModes.includes("aEEG")) {
      setPositions((prev) => ({ ...prev, aEEG: [] }));
    }
  };

  const togglePosition = (pos: string) => {
    setPositions((prev) => {
      const current = prev["aEEG"] || [];
      return {
        ...prev,
        aEEG: current.includes(pos)
          ? current.filter((p) => p !== pos)
          : [...current, pos],
      };
    });
  };

  const handleSubmit = () => {
    if (selectedModes.length > 0 && (!startTime || !endTime)) {
      alert("Please select start and end time.");
      return;
    }
    if (startTime && endTime && new Date(startTime) >= new Date(endTime)) {
      alert("End time must be after start time.");
      return;
    }
    onApply({ selectedModes, positions, startTime, endTime });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#212121]  rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10  to-purple-600 rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Mode Selection</h2>
              <p className="text-sm text-gray-400">Configure monitoring parameters</p>
            </div>
          </div>
          <div
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-medium text-white mb-3">Select Monitoring Modes</h3>
            <div className="grid grid-cols-3 gap-3">
              {["CBT", "EEG", "aEEG"].map((mode) => (
                <label
                  key={mode}
                  className={`
                    relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all
                    ${selectedModes.includes(mode)
                      ? "border-blue-500 bg-blue-900/30 text-blue-400"
                      : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 text-gray-300"
                    }
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedModes.includes(mode)}
                    onChange={() => toggleMode(mode)}
                    className="sr-only"
                  />
                  <div
                    className={`
                      w-8 h-8 rounded-full border-2 flex items-center justify-center mb-2 transition-colors
                      ${selectedModes.includes(mode)
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-600"
                      }
                    `}
                  >
                    {selectedModes.includes(mode) && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm font-medium">{mode}</span>
                </label>
              ))}
            </div>
          </div>
          {selectedModes.includes("aEEG") && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-white">Position for aEEG</h3>
              <div className="flex gap-2">
                {["Right", "Left", "Cross"].map((pos) => (
                  <label
                    key={pos}
                    className={`
                      flex-1 p-3 rounded-lg border-2 cursor-pointer text-center transition-all
                      ${(positions["aEEG"] || []).includes(pos)
                        ? "border-blue-500 bg-blue-900/30 text-blue-400"
                        : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 text-gray-300"
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      checked={(positions["aEEG"] || []).includes(pos)}
                      onChange={() => togglePosition(pos)}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">{pos}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {selectedModes.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-gray-400" />
                <h3 className="text-sm font-medium text-white">Time Range</h3>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-2">Start Time</label>
                  <input
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-2">End Time</label>
                  <input
                    type="datetime-local"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-3 p-6 border-t border-gray-800 bg-[#212121]  rounded-b-2xl">
          <div
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Cancel
          </div>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-[1.02]"
          >
            Apply Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModeModal;