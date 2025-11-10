import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EEGLineData {
  timestamp: string;
  time_seconds: number;
  sequence: number;
  eeg_value: number;
  is_historic: boolean;
}

interface EEGChartProps {
  eegLineData: EEGLineData[];
}

const EEGChart: React.FC<EEGChartProps> = ({ eegLineData }) => {
  const [selectedChannel, setSelectedChannel] = useState<"cross" | "left" | "right">("cross");

  const formatSeconds = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Map eegLineData based on selected channel
  const chartData = eegLineData.map((d) => ({
    ...d,
    eeg_value: selectedChannel === "cross" ? d.eeg_value : d.eeg_value, // Adjust if storing right/left separately
  }));

  return (
    <div className="bg-[#212121] rounded-lg p-4 mb-4">
      <div className="flex items-center mb-3">
        <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
          <Menu size={18} className="text-white" />
        </div>
        <div className="flex-1 text-center">Monitor: EEG</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="bg-gray-700 p-1 rounded flex items-center justify-center">
              <span className="text-blue-400 text-lg font-bold">
                {eegLineData.length > 0
                  ? `${eegLineData[eegLineData.length - 1]?.eeg_value.toFixed(1)} μV`
                  : "0 μV"}
              </span>
            </div>
            {/* Dropdown for channel selection */}
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value as any)}
              className="bg-gray-700 text-white px-2 py-1 rounded"
            >
              <option value="right">Right</option>
              <option value="left">Left</option>
              <option value="cross">Cross</option>
            </select>
            <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
              <X size={16} className="text-white" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="#374151" vertical={false} horizontal={true} />
            <XAxis
              dataKey="time_seconds"
              stroke="#9CA3AF"
              tick={{ fontSize: 11 }}
              tickFormatter={formatSeconds}
              ticks={[0, 3, 6, 9, 12, 15]}
              interval={0}
              type="number"
              domain={[0, 15]}
              label={{ value: "Time (seconds)", angle: 0, position: "insideBottom", fill: "#9CA3AF", offset: -5 }}
            />
            <YAxis
              domain={[0, 100]}
              stroke="#9CA3AF"
              tick={{ fontSize: 11 }}
              ticks={[0, 20, 40, 60, 80, 100]}
              label={{ value: "μV", angle: -90, position: "insideLeft", fill: "#9CA3AF" }}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#212121", borderColor: "#374151" }}
              labelStyle={{ color: "#60A5FA" }}
              labelFormatter={(value: number) => `${value.toFixed(1)}s`}
              formatter={(value: number) => [`${value.toFixed(1)} μV`, "EEG"]}
            />
            <Line
              type="monotone"
              dataKey="eeg_value"
              stroke="#60A5FA"
              strokeWidth={2}
              dot={false}
              name="EEG"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EEGChart;
