import React from "react";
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

interface ImpedanceData {
  timestamp: string;
  time_seconds: number;
  sequence: number;
  impedance_value: number;
  is_historic: boolean;
}

interface ImpedanceChartProps {
  impedanceData: ImpedanceData[];
}

const ImpedanceChart: React.FC<ImpedanceChartProps> = ({ impedanceData }) => {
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
                {impedanceData.length > 0
                  ? `${impedanceData[impedanceData.length - 1]?.impedance_value.toFixed(1)} kΩ`
                  : "0 kΩ"}
              </span>
            </div>
            <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
              <X size={16} className="text-white" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={impedanceData}>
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
    </div>
  );
};

export default ImpedanceChart;