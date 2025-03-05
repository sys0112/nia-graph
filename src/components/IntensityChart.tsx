import React, { useEffect, useState } from "react";
import { LineChart, XAxis, YAxis, Tooltip, CartesianGrid, Line, ReferenceDot, Bar } from "recharts";

interface DataItem {
  time: number;
  alarm: boolean; // isalarm을 boolean으로 변경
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

        // 원래 순서대로 predictedIntensity 값을 계산
        const originalData: DataItem[] = jsonData.map((item: any, index: number) => {
          const time = (index + 1) * 100;
          return {
            time,
            alarm: item.isalarm,
            listidx: item.listidx,
            predictedIntensity: 871.47 * Math.pow(time, -0.638), // 원래 순서 기준으로 계산
            rainfallIntensity: item.rainfallintensity || Math.random() * 20, // 예제 데이터
          };
        });

        // listidx 기준으로 정렬하되, predictedIntensity는 원래 순서 유지
        const sortedData = [...originalData]
          .sort((a, b) => a.listidx - b.listidx)
          .map((item, index) => ({
            ...item,
            predictedIntensity: originalData[index].predictedIntensity, // 원래 순서의 값을 유지
          }));

        setData(sortedData);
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

        {/* isalarm이 true인 경우에만 빨간색 점 표시 */}
        {data
          .filter((entry) => entry.alarm) // alarm이 true인 경우만 필터링
          .map((entry, index) => (
            <ReferenceDot key={index} x={entry.time} y={entry.rainfallIntensity} r={4} fill="red" stroke="red" />
          ))}
      </LineChart>
    </div>
  );
};

export default IntensityChart;
