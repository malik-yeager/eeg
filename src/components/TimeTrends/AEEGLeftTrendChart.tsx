import React from "react";
import { Menu, BarChart3, Play, Pause, Plus, Minus } from "lucide-react";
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
    left_min: number;
    left_max: number;
    is_historic: boolean;
}

interface AEEGLeftTrendChartProps {
    eegData: EEGData[];
    zoomLevel: number;
    setZoomLevel: (value: number) => void;
    zoomStart: number;
    setZoomStart: (value: number) => void;
    zoomEnd: number;
    setZoomEnd: (value: number) => void;
    isPlaying: boolean;
    togglePlayPause: () => void;
    currentTime: number;
    startTime: number;
    endTime: number;
    handleSliderChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    formatTimeLabel: (time: number) => string;
}

const AEEGLeftTrendChart: React.FC<AEEGLeftTrendChartProps> = ({
    eegData,
    zoomLevel,
    setZoomLevel,
    zoomStart,
    setZoomStart,
    zoomEnd,
    setZoomEnd,
    isPlaying,
    togglePlayPause,
    currentTime,
    startTime,
    endTime,
    handleSliderChange,
    formatTimeLabel,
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
        const timeFilteredData = eegData.filter((data) => {
            const dataTime = new Date(data.timestamp).getTime();
            return !isNaN(dataTime) && dataTime >= startTime && dataTime <= currentTime;
        });
        if (zoomStart === 0 && zoomEnd === 1) return timeFilteredData;
        const totalDataPoints = timeFilteredData.length;
        const startIndex = Math.floor(totalDataPoints * zoomStart);
        const endIndex = Math.ceil(totalDataPoints * zoomEnd);
        return timeFilteredData.slice(startIndex, endIndex);
    };

    const Candlestick = (props: any) => {
        const { x, y, width, height, payload } = props;
        if (!payload) return null;
        const { low, high } = { low: payload.left_min, high: payload.left_max };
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
        if (isNaN(date.getTime())) return "Invalid Time";
        const hours = date.getHours().toString().padStart(2, "0");
        const minutes = date.getMinutes().toString().padStart(2, "0");
        const seconds = date.getSeconds().toString().padStart(2, "0");
        return `${hours}:${minutes}:${seconds}`;
    };
    const percent =
        endTime > startTime
            ? ((currentTime - startTime) / (endTime - startTime)) * 100
            : 0;

    return (
        <div className="bg-[#212121] rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
                <div className="bg-gray-700 p-2 rounded flex items-center justify-center">
                    <Menu size={18} className="text-white" />
                </div>
                <div className="flex-1 text-center">Revive: aEEG (Left)</div>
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
                            className={`p-2 rounded flex items-center justify-center transition-all duration-150 transform hover:scale-110 cursor-pointer ${zoomLevel <= 1 ? "bg-gray-600 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-500"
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
                                {getFilteredEEGData().length > 0 ? `${getFilteredEEGData()[getFilteredEEGData().length - 1]?.left_max} μV` : "0 μV"}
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
                                labelFormatter={formatTime}
                                formatter={(value: number, name: string, props: any) => {
                                    const data = props.payload;
                                    if (data) {
                                        return [`Min: ${data.left_min} μV, Max: ${data.left_max} μV`, "Left aEEG"];
                                    }
                                    return [value, name];
                                }}
                            />
                            <Bar dataKey="left_max" shape={<Candlestick />} fill="#06B6D4" />
                        </ComposedChart>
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

export default AEEGLeftTrendChart;
