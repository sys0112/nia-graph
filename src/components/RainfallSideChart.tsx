import React, { useEffect, useState } from "react";
import { LineChart, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine, Line } from "recharts";

// Define the interface for the data item
interface DataItem {
  time: string;
  waterlevel: number;
  listidx: number; // Add listidx for sorting
}

const RainfallSideChart: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:50013/simulation/waterlevel")
      .then((response) => response.json())
      .then((jsonData) => {
        console.log(jsonData);  // Add this line to log the fetched data

        // API 데이터 변환 (localdatetime -> time, waterlevel -> waterlevel)
        const transformedData: DataItem[] = jsonData
          .map((item: any) => {
            // Extract date and hour from localdatetime
            const date = new Date(item.localdatetime);
            const day = date.getDate();  // Get the day of the month
            const hour = date.getHours();  // Get the hour

            const timeString = `${day}일 ${hour}시`;  // Format the time as "26일 8시"
            console.log("Formatted time:", timeString); // Debugging line

            return {
              time: timeString,
              waterlevel: item.waterlevel,
              listidx: item.listidx,  // Keep the listidx for sorting
            };
          })
          // Sort the data by listidx
          .sort((a: DataItem, b: DataItem) => a.listidx - b.listidx);  // Sort the data by listidx

        setData(transformedData);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
      <h2 className="text-lg font-bold mb-2 text-white">강수량 및 수위</h2>

      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="gray" />
        <XAxis dataKey="time" />
        <YAxis />

        {/* 기준선 (예: 수위 10m 기준선) */}
        <ReferenceLine y={2} stroke="red" label="기준 수위" />

        {/* 시간 기준 점선 (예: 14시 점선) */}
        <ReferenceLine x="26일 9시" stroke="blue" strokeDasharray="3 3" />

        <Tooltip />
        <Line type="monotone" dataKey="waterlevel" stroke="#00FF00" strokeWidth={2} />
      </LineChart>
    </div>
  );
};

export default RainfallSideChart;
