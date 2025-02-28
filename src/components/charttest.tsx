import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";

// 샘플 데이터
const data = [
  { time: "26일 8시", waterlevel: 5 },
  { time: "26일 9시", waterlevel: 6 },
  { time: "26일 10시", waterlevel: 7 },
  { time: "26일 11시", waterlevel: 8 },
  { time: "26일 12시", waterlevel: 9 },
  { time: "26일 13시", waterlevel: 10 },
  { time: "26일 14시", waterlevel: 11 },
  { time: "26일 15시", waterlevel: 12 },
  { time: "26일 16시", waterlevel: 13 },
  { time: "26일 17시", waterlevel: 14 },
  { time: "26일 18시", waterlevel: 15 },
  { time: "26일 19시", waterlevel: 16 },
  { time: "26일 20시", waterlevel: 17 },
  { time: "26일 21시", waterlevel: 18 },
  { time: "26일 22시", waterlevel: 19 },
  { time: "26일 23시", waterlevel: 20 },
];

const ChartTest: React.FC = () => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <LineChart width={600} height={300} data={data}>
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        {/* 기준선 추가 */}
        <ReferenceLine x="26일 12시" stroke="red" label="기준선" />
        <Line type="monotone" dataKey="waterlevel" stroke="#00FF00" strokeWidth={2} dot={false} />
      </LineChart>
    </div>
  );
};

export default ChartTest;
