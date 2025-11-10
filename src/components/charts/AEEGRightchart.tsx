import React from "react";
import { Menu, BarChart3, X, Plus, Minus } from "lucide-react";
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EEGData {
  timestamp: string;
  timestamp_ms: number;
  sequence: number;
  right_min: number;
  right_max: number;
  is_historic: boolean;
}

interface AEEGRightChartProps {
  eegData: EEGData[];
  zoomLevel: number;
  setZoomLevel: (value: number) => void;
  zoomStart: number;
  setZoomStart: (value: number) => void;
  zoomEnd: number;
  setZoomEnd: (value: number) => void;
}

const AEEGRightChart: React.FC<AEEGRightChartProps> = ({
  eegData,
  zoomLevel,
  setZoomLevel,
  zoomStart,
  setZoomStart,
  zoomEnd,
  setZoomEnd,
}) => {
  const zoomIn = () => {
    const currentCenter = (zoomStart + zoomEnd) / 2;
    const currentWidth = zoomEnd - zoomStart;
    const newWidth = Math.max(0.01, currentWidth * 0.5);
    const newStart = Math.max(0, currentCenter - newWidth / 2);
    const newEnd = Math.min(1, currentCenter + newWidth / 2);
    setZoomStart(newStart);
    setZoomEnd(newEnd);
    setZoomLevel(zoomLevel * 2);
  };

  const zoomOut = () => {
    const currentCenter = (zoomStart + zoomEnd) / 2;
    const currentWidth = zoomEnd - zoomStart;
    const newWidth = Math.min(1, currentWidth * 2);
    const newStart = Math.max(0, currentCenter - newWidth / 2);
    const newEnd = Math.min(1, currentCenter + newWidth / 2);
    setZoomStart(newStart);
    setZoomEnd(newEnd);
    setZoomLevel(Math.max(1, zoomLevel * 0.5));
  };

  const resetZoom = () => {
    setZoomStart(0);
    setZoomEnd(1);
    setZoomLevel(1);
  };

  const getFilteredEEGData = () => {
    if (zoomStart === 0 && zoomEnd === 1) return eegData;
    const totalDataPoints = eegData.length;
    const startIndex = Math.floor(totalDataPoints * zoomStart);
    const endIndex = Math.ceil(totalDataPoints * zoomEnd);
    return eegData.slice(startIndex, endIndex);
  };

  const Candlestick = (props: any) => {
    const { x, y, width, height, payload } = props;
    if (!payload) return null;
    const { low, high } = { low: payload.right_min, high: payload.right_max };
    const candleColor = "#06B6D4";
    const chartHeight = height;
    const yMax = 100;
    const yMin = 0;
    const scale = chartHeight / (yMax - yMin);
    const highY = y + chartHeight - (high - yMin) * scale;
    const lowY = y + chartHeight - (low - yMin) * scale;
    const bodyHeight = Math.max(1, Math.abs(lowY - highY));
    const bodyY = Math.min(highY, lowY);
    const candleWidth = width;
    const candleX = x;
    return (
      <g>
        <rect
          x={candleX}
          y={bodyY}
          width={candleWidth}
          height={bodyHeight}
          fill={candleColor}
          stroke={candleColor}
          strokeWidth="0.5"
          fillOpacity={0.8}
          rx={0.5}
        />
      </g>
    );
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="bg-[#212121] rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
          <Menu size={18} className="text-white" />
        </div>
        <div className="flex-1 text-center">Revive: aEEG (Right)</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-2">
            <div className="px-2 py-1 bg-gray-800 rounded text-xs text-cyan-400 font-mono">
              {Math.round(zoomLevel * 100)}%
            </div>
            <div
              onClick={zoomIn}
              className="bg-cyan-600 p-2 rounded flex items-center justify-center hover:bg-cyan-500 cursor-pointer transition-all duration-150 transform hover:scale-110"
              title="Zoom In"
            >
              <Plus size={16} className="text-white" />
            </div>
            <div
              onClick={zoomOut}
              className={`p-2 rounded flex items-center justify-center transition-all duration-150 transform hover:scale-110 cursor-pointer ${
                zoomLevel <= 1 ? "bg-gray-600 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-500"
              }`}
              title="Zoom Out"
            >
              <Minus size={16} className="text-white" />
            </div>
            <div
              onClick={resetZoom}
              className="bg-gray-600 p-2 rounded flex items-center justify-center hover:bg-gray-500 cursor-pointer transition-colors"
              title="Reset Zoom"
            >
              <span className="text-white text-xs font-bold">R</span>
            </div>
          </div>
          <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
            <BarChart3 size={14} className="text-white" />
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-gray-700 p-1 rounded flex items-center justify-center">
              <span className="text-cyan-400 text-lg font-bold">
                {eegData.length > 0 ? `${eegData[eegData.length - 1]?.right_max} μV` : "0 μV"}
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
          <ComposedChart
            data={getFilteredEEGData()}
            barCategoryGap={0}
            barGap={0}
            margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
          >
            <CartesianGrid stroke="#374151" vertical={false} horizontal={true} />
            <XAxis
              dataKey="timestamp"
              stroke="#9CA3AF"
              tick={{ fontSize: 10 }}
              tickFormatter={formatTime}
              interval={Math.floor(getFilteredEEGData().length / 6)}
              padding={{ left: 0, right: 0 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              stroke="#9CA3AF"
              tick={{ fontSize: 10 }}
              ticks={[0, 5, 10, 25, 50, 100]}
              tickCount={6}
              type="number"
              label={{ value: "μV", angle: -90, position: "insideLeft", fill: "#9CA3AF" }}
              padding={{ top: 0, bottom: 0 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#212121", borderColor: "#374151", border: "1px solid #374151" }}
              labelStyle={{ color: "#06B6D4" }}
              labelFormatter={(value) => formatTime(value)}
              formatter={(value: number, name: string, props: any) => {
                const data = props.payload;
                if (data) {
                  return [`Min: ${data.right_min} μV, Max: ${data.right_max} μV`, "Right aEEG"];
                }
                return [value, name];
              }}
            />
            <Bar dataKey="right_max" shape={<Candlestick />} fill="#06B6D4" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AEEGRightChart;