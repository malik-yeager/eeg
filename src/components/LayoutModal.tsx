import React, { useState } from "react";
import { X, Layout, Zap } from "lucide-react";

interface LayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (config: { selectedModes: string[], positions: { [key: string]: string[] }, impedance: boolean }) => void;
}

const LayoutModal: React.FC<LayoutModalProps> = ({ isOpen, onClose, onApply }) => {
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [positions, setPositions] = useState<{ [key: string]: string[] }>({});
  const [impedance, setImpedance] = useState(false);

  // Toggle mode selection
  const toggleMode = (mode: string) => {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
    // Reset positions if mode deselected
    if (positions[mode] && selectedModes.includes(mode)) {
      setPositions((prev) => ({ ...prev, [mode]: [] }));
    }
  };

  // Toggle channel positions for specific mode
  const togglePosition = (pos: string, mode: string) => {
    setPositions((prev) => {
      const current = prev[mode] || [];
      return {
        ...prev,
        [mode]: current.includes(pos)
          ? current.filter((p) => p !== pos)
          : [...current, pos],
      };
    });
  };

  const handleSubmit = () => {
    onApply({ selectedModes, positions, impedance });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#212121] rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Layout Configuration</h2>
              <p className="text-sm text-gray-400">Select monitoring layout</p>
            </div>
          </div>
          <div
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-gray-300" />
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Monitoring Modes */}
          <div>
            <h3 className="text-sm font-medium text-white mb-3">Select Monitoring Modes</h3>
            <div className="grid grid-cols-3 gap-3">
              {["CBT", "EEG", "aEEG"].map((mode) => (
                <label
                  key={mode}
                  className={`
                    relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all
                    ${selectedModes.includes(mode)
                      ? "border-purple-500 bg-purple-900/30 text-purple-400"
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
                        ? "border-purple-500 bg-purple-500"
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

          {/* EEG Channels */}
          {selectedModes.includes("EEG") && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-white">Select EEG Channels</h3>
              <div className="flex gap-2">
                {["Right", "Left", "Cross"].map((pos) => (
                  <label
                    key={pos}
                    className={`
                      flex-1 p-3 rounded-lg border-2 cursor-pointer text-center transition-all
                      ${(positions["EEG"] || []).includes(pos)
                        ? "border-purple-500 bg-purple-900/30 text-purple-400"
                        : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 text-gray-300"
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      checked={(positions["EEG"] || []).includes(pos)}
                      onChange={() => togglePosition(pos, "EEG")}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">{pos}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* aEEG Channels */}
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
                        ? "border-purple-500 bg-purple-900/30 text-purple-400"
                        : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 text-gray-300"
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      checked={(positions["aEEG"] || []).includes(pos)}
                      onChange={() => togglePosition(pos, "aEEG")}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">{pos}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Additional Options */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm font-medium text-white">Additional Options</h3>
            </div>
            <label
              className={`
                flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all
                ${impedance
                  ? "border-purple-500 bg-purple-900/30 text-purple-400"
                  : "border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 text-gray-300"
                }
              `}
            >
              <input
                type="checkbox"
                checked={impedance}
                onChange={() => setImpedance(!impedance)}
                className="sr-only"
              />
              <div
                className={`
                  w-6 h-6 rounded border-2 flex items-center justify-center transition-colors
                  ${impedance ? "border-purple-500 bg-purple-500" : "border-gray-600"}
                `}
              >
                {impedance && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div>
                <span className="text-sm font-medium">Enable Impedance Monitoring</span>
                <p className="text-xs text-gray-500">Monitor electrode impedance values</p>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-800 bg-[#212121] rounded-b-2xl">
          <div
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Cancel
          </div>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-[1.02]"
          >
            Apply Layout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LayoutModal;
