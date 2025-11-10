import React from "react";
import { Menu, Play, Pause } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ImpedanceData {
  timestamp: string;
  time_seconds: number;
  sequence: number;
  impedance_value: number;
  is_historic: boolean;
}

interface ImpedanceTrendChartProps {
  impedanceData: ImpedanceData[];
  isPlaying: boolean;
  togglePlayPause: () => void;
  currentTime: number;
  startTime: number;
  endTime: number;
  handleSliderChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formatTimeLabel: (time: number) => string;
}

const ImpedanceTrendChart: React.FC<ImpedanceTrendChartProps> = ({
  impedanceData,
  isPlaying,
  togglePlayPause,
  currentTime,
  startTime,
  endTime,
  handleSliderChange,
  formatTimeLabel,
}) => {
  const filteredData = impedanceData.filter((data) => {
    const dataTime = new Date(data.timestamp).getTime();
    return !isNaN(dataTime) && dataTime >= startTime && dataTime <= currentTime;
  });
  const percent =
  endTime > startTime
      ? ((currentTime - startTime) / (endTime - startTime)) * 100
      : 0;


  return (
    <div className="bg-[#212121] rounded-lg p-4 mb-4">
      <div className="flex items-center mb-3">
        <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
          <Menu size={18} className="text-white" />
        </div>
        <div className="flex-1 text-center">Monitor: Impedance</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="bg-gray-700 p-1 rounded flex items-center justify-center">
              <span className="text-green-400 text-lg font-bold">
                {filteredData.length > 0
                  ? `${filteredData[filteredData.length - 1]?.impedance_value.toFixed(1)} kΩ`
                  : "0 kΩ"}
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
      <div className="w-full h-80"> {/* Increased height */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={filteredData}>
              <CartesianGrid stroke="#374151" vertical={false} horizontal={true} />
              <XAxis
                dataKey="time_seconds"
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                tickFormatter={(sec: number) => sec}
                ticks={[0, 15, 30, 45, 60]}
                interval={0}
                type="number"
                domain={[0, 60]}
                label={{ value: "Time (seconds)", angle: 0, position: "insideBottom", fill: "#9CA3AF", offset: -5 }}
              />
              <YAxis
                domain={[0, 50]}
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                ticks={[0, 10, 20, 30, 40, 50]}
                label={{ value: "kΩ", angle: -90, position: "insideLeft", fill: "#9CA3AF" }}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#212121", borderColor: "#374151" }}
                labelStyle={{ color: "#10B981" }}
                labelFormatter={(value: number) => `${value}s`}
                formatter={(value: number) => [`${value.toFixed(1)} kΩ`, "Impedance"]}
              />
              <Line
                type="monotone"
                dataKey="impedance_value"
                stroke="#10B981"
                strokeWidth={2}
                dot={true}
                name="Impedance"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-300">Current Time: {formatTimeLabel(currentTime)}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={percent}
                        onChange={handleSliderChange}
                        className="custom-range w-full h-2 rounded-lg appearance-none cursor-pointer"
                        style={{
                            background: `linear-gradient(to right, white ${percent}%, #374151 ${percent}%)`,
                        }}
                    />

                    <div className="flex justify-between text-xs text-white mt-2">
                        <span>{formatTimeLabel(startTime)}</span>
                        <span>{formatTimeLabel(endTime)}</span>
                    </div>
                </div>
      </div>
    </div>
  );
};

export default ImpedanceTrendChart;