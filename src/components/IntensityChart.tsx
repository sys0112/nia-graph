import React, { useEffect, useState } from "react";
import { LineChart, XAxis, YAxis, Tooltip, CartesianGrid, Line, ReferenceDot, Bar } from "recharts";

interface DataItem {
  time: number;
  alarm: number;
  listidx: number;
  predictedIntensity: number;
  rainfallIntensity: number;
}

const IntensityChart: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:50013/nomo/result")
      .then((response) => response.json())
      .then((jsonData) => {
        console.log(jsonData);

        const transformedData: DataItem[] = jsonData
          .map((item: any, index: number) => {
            const time = (index + 1) * 100;
            return {
              time,
              alarm: item.isalarm,
              listidx: item.listidx,
              predictedIntensity: 871.47 * Math.pow(time, -0.638),
              rainfallIntensity: item.rainfallIntensity || Math.random() * 20, // 예제 데이터
            };
          });

        setData(transformedData);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  useEffect(() => {
    console.log("Updated data:", data);
  }, [data]);

  return (
    <div className="bg-gray-700 p-4 rounded-lg relative">
      <LineChart width={400} height={300} data={data} className="relative z-10">
        <CartesianGrid vertical={false} />
        <XAxis dataKey="time" label={{ value: "강우 지속시간(분)", position: "insideBottom", offset: -5 }} />
        <YAxis label={{ value: "강우 강도 (mm/hr)", angle: -90, position: "insideLeft" }} axisLine={false} />
        <Tooltip />
        <Line type="monotone" dataKey="predictedIntensity" stroke="#ff7300" dot={false} strokeDasharray="5 5" />
        <Bar dataKey="rainfallIntensity" fill="#8884d8" barSize={6} />
        {/* {data.map((entry, index) => (
          <ReferenceDot key={index} x={entry.time} y={entry.alarm} r={4} fill="red" stroke="red" />
        ))} */}
      </LineChart>
    </div>
  );
};

export default IntensityChart;
