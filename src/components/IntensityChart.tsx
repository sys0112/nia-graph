import React, { useEffect, useState } from "react";
import { LineChart, XAxis, YAxis, Tooltip, CartesianGrid, Line, ReferenceDot } from "recharts";

// Define the structure of each data item
interface DataItem {
  time: string;
  intensity: number;
  alarm: number;
  listidx: number; // Include listidx for sorting
}

const IntensityChart: React.FC = () => {
  // Use the DataItem type for the state
  const [data, setData] = useState<DataItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:50013/nomo/result")
      .then((response) => response.json())
      .then((jsonData) => {
        console.log(jsonData);  // Log the fetched data

        // API 데이터 변환 (duration -> time, nomovalue -> intensity, isalarm -> alarm)
        const transformedData: DataItem[] = jsonData
          .map((item: any, index: number) => ({
            time: (index + 1) * 100,  // Change the time values to 100, 200, 300, ...
            intensity: item.rainfallintensity,
            alarm: item.isalarm,
            listidx: item.listidx,  // Keep the listidx for sorting
          }))
          // Sort the data by listidx
          .sort((a: DataItem, b: DataItem) => a.listidx - b.listidx);  // Sort the data by listidx

        setData(transformedData); // Update state with transformed and sorted data
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // This effect logs the updated data after the state has been updated
  useEffect(() => {
    console.log("Updated data:", data);
  }, [data]); // Runs whenever `data` changes

  return (
    <div className="bg-gray-700 p-4 rounded-lg">
      <h2 className="text-lg font-bold mb-2">강우 강도 & 지속시간</h2>
      <LineChart width={400} height={300} data={data}>
        <CartesianGrid vertical={false} /> {/* 세로줄 없애기 */}
        <XAxis dataKey="time" label={{ value: "강우 지속시간(분)", position: "insideBottom", offset: -5 }} />
        <YAxis label={{ value: "강우 강도 (mm/hr)", angle: -90, position: "insideLeft" }} axisLine={false} /> {/* Y축 선 없애기 */}
        <Tooltip />
        <Line type="monotone" dataKey="intensity" stroke="#61dafb" dot={false} /> {/* 동그라미 없애기 */}
        
        {data.map((entry, index) => (
          <ReferenceDot key={index} x={entry.time} y={entry.alarm} r={4} fill="red" stroke="red" />
        ))}
      </LineChart>
    </div>
  );
};

export default IntensityChart;
