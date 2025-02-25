import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from "recharts";

const data = [
  { time: "10시", rainfall: 5, waterLevel: 7 },
  { time: "12시", rainfall: 10, waterLevel: 8 },
  { time: "14시", rainfall: 20, waterLevel: 9 },
  { time: "16시", rainfall: 15, waterLevel: 10 },
  { time: "18시", rainfall: 25, waterLevel: 12 },
];

const RainfallChart: React.FC = () => {
  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
      <h2 className="text-lg font-bold mb-2">강수량 및 수위</h2>

      
      {/* 수위 라인 차트 (기준선 및 점선 추가) */}
      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="gray" />
        <XAxis dataKey="time" />
        <YAxis />

        {/* 기준선 (예: 수위 10m 기준선) */}
        <ReferenceLine y={10} stroke="lightpink" label="기준 수위" />

        {/* 시간 기준 점선 (예: 14시 점선) */}
        <ReferenceLine x="14시" stroke="blue" strokeDasharray="3 3" />

        <Tooltip />
        <Line type="monotone" dataKey="waterLevel" stroke="#00FF00" strokeWidth={2} />
      </LineChart>
    </div>
  );
};

export default RainfallChart;
