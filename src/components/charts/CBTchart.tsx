import React from "react";
import { Menu, BarChart3, X } from "lucide-react";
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

interface CBTChartProps {
  cbtData: CBTData[];
}

const CBTChart: React.FC<CBTChartProps> = ({ cbtData }) => {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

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
              <span className="text-yellow-400 text-lg font-bold">34.5°C</span>
            </div>
            <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
              <X size={16} className="text-white" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={cbtData}>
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
              labelFormatter={(value) => formatTime(value)}
              formatter={(value: number) => [`${value.toFixed(1)}°C`, "CBT"]}
            />
            <Line type="monotone" dataKey="right_min" stroke="#FCD34D" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CBTChart;