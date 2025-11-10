import React from "react";
import { Menu, BarChart3, Play, Pause } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface CBTData {
  timestamp: string;
  sequence: number;
  right_min: number;
  left_min: number;
  is_historic: boolean;
}

interface CBTTrendChartProps {
  cbtData: CBTData[];
  isPlaying: boolean;
  togglePlayPause: () => void;
  currentTime: number;
  startTime: number;
  endTime: number;
  handleSliderChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formatTimeLabel: (time: number) => string;
}

const CBTTrendChart: React.FC<CBTTrendChartProps> = ({
  cbtData,
  isPlaying,
  togglePlayPause,
  currentTime,
  startTime,
  endTime,
  handleSliderChange,
  formatTimeLabel,
}) => {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) return "Invalid Time";
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const filteredData = cbtData.filter((data) => {
    const dataTime = new Date(data.timestamp).getTime();
    return !isNaN(dataTime) && dataTime >= startTime && dataTime <= currentTime;
  });

  return (
    <div className="bg-[#212121] rounded-lg p-4 mb-4">
      <div className="flex items-center mb-3">
        <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
          <Menu size={18} className="text-white" />
        </div>
        <div className="flex-1 text-center">Review: CBT</div>
        <div className="flex items-center gap-3">
          <select className="bg-gray-700 text-white px-3 py-1 rounded text-sm border border-gray-600">
            <option>CBT</option>
          </select>
          <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
            <BarChart3 size={14} className="text-white" />
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-gray-700 p-1 rounded flex items-center justify-center">
              <span className="text-yellow-400 text-lg font-bold">
                {filteredData.length > 0 ? `${filteredData[filteredData.length - 1].right_min.toFixed(1)}°C` : "0°C"}
              </span>
            </div>
            <div
              onClick={togglePlayPause}
              className="bg-gray-700 p-2 rounded flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors"
            >
              {isPlaying ? (
                <Pause size={16} className="text-white" />
              ) : (
                <Play size={16} className="text-white" />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-80"> {/* Increased height to accommodate slider */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={filteredData}>
              <CartesianGrid stroke="#374151" vertical={true} horizontal={true} />
              <XAxis
                dataKey="timestamp"
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                tickFormatter={formatTime}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[33, 37]}
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                label={{ value: "°C", angle: -90, position: "insideLeft", fill: "#9CA3AF" }}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#212121", borderColor: "#374151" }}
                labelStyle={{ color: "#FCD34D" }}
                labelFormatter={formatTime}
                formatter={(value: number) => [`${value.toFixed(1)}°C`, "CBT"]}
              />
              <Line type="monotone" dataKey="right_min" stroke="#FCD34D" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-300">Current Time: {formatTimeLabel(currentTime)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={endTime > startTime ? ((currentTime - startTime) / (endTime - startTime)) * 100 : 0}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>{formatTimeLabel(startTime)}</span>
            <span>{formatTimeLabel(endTime)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CBTTrendChart;