import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceDot } from "recharts";

const data = [
  { duration: 10, intensity: 150, alarm: 120 },
  { duration: 30, intensity: 100, alarm: 80 },
  { duration: 60, intensity: 50, alarm: 40 },
  { duration: 120, intensity: 20, alarm: 15 },
  { duration: 300, intensity: 5, alarm: 3 },
];

const IntensityChart: React.FC = () => {
  return (
    <div className="bg-gray-700 p-4 rounded-lg">
      <h2 className="text-lg font-bold mb-2">강우 강도 & 지속시간</h2>
      <LineChart width={400} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="duration" label={{ value: "강우 지속시간(분)", position: "insideBottom", offset: -5 }} />
        <YAxis label={{ value: "강우 강도 (mm/hr)", angle: -90, position: "insideLeft" }} />
        <Tooltip />
        <Line type="monotone" dataKey="intensity" stroke="#61dafb" />

        {/* 알람 점 추가 (각 해당 시간대에 점으로 표시) */}
        {data.map((entry, index) => (
          <ReferenceDot key={index} x={entry.duration} y={entry.alarm} r={1} fill="red" stroke="red" />
        ))}
      </LineChart>
    </div>
  );
};

export default IntensityChart;