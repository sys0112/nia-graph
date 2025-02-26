import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

// Define the interface for the data item
interface DataItem {
  time: string;
  rainfall: number;
  listidx: number;
}

const RainfallChart: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:50013/flood/result")
      .then((response) => response.json())
      .then((jsonData) => {
        console.log(jsonData);  // Add this line to log the fetched data

        // API 데이터 변환 (localdatetime -> time, rainfallintensity -> rainfall)
        const transformedData: DataItem[] = jsonData
          .map((item: any) => {
            // Extract date and hour from localdatetime
            const date = new Date(item.localdatetime);
            const day = date.getDate();  // Get the day of the month
            const hour = date.getHours();  // Get the hour

            return {
              time: `${day}일 ${hour}시`,  // Format the time as "26일 8시"
              rainfall: item.rainfall,
              listidx: item.listidx,  // Keep the listidx for sorting
            };
          })
          // Explicitly type 'a' and 'b' as DataItem
          .sort((a: DataItem, b: DataItem) => a.listidx - b.listidx);  // Sort the data by listidx

        setData(transformedData);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
      <h2 className="text-lg font-bold mb-2 text-white">강수량 차트</h2>

      <BarChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="gray" />
        <XAxis dataKey="time" />
        <YAxis domain={["dataMax", 0]} reversed={true} ticks={[5, 10, 15, 20]} />
        <Tooltip />
        <Bar dataKey="rainfall" fill="#4C9AFF" />
      </BarChart>
    </div>
  );
};

export default RainfallChart;
