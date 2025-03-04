import React, { useEffect, useState } from "react";
import { LineChart, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine, Line } from "recharts";

// Define the interface for the data item
interface DataItem {
  time: string;
  waterlevel: number;
  listidx: number; // Add listidx for sorting
  timeLabel: string;  // Add timeLabel to track unique times
  timeIndex: number;  // Add timeIndex for X-axis positioning
}

const RainfallSideChart: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);
  const [referenceTime, setReferenceTime] = useState<string>("");
  const [referenceIndex, setReferenceIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("http://localhost:50013/simulation/waterlevel")
      .then((response) => response.json())
      .then((jsonData) => {
        console.log(jsonData);  // Log the fetched data for debugging

        const seenTimes = new Set<string>();  // Set to track duplicate times

        // API 데이터 변환 (localdatetime -> time, waterlevel -> waterlevel)
        const transformedData: DataItem[] = jsonData
          .map((item: any, index: number) => {
            // Extract date and hour from localdatetime
            const date = new Date(item.localdatetime);
            const day = date.getDate();  // Get the day of the month
            const hour = date.getHours();  // Get the hour

            const timeString = `${day}일 ${hour}시`;  // Format the time as "26일 8시"
            console.log("Formatted time:", timeString); // Debugging line

            // Check if the time is already in the Set, and decide whether to set the label
            const timeLabel = seenTimes.has(timeString) ? "" : timeString;
            seenTimes.add(timeString);  // Add the time to the Set to track it

            return {
              time: timeString,
              waterlevel: item.waterlevel,
              listidx: item.listidx,  // Keep the listidx for sorting
              timeLabel: timeLabel,    // Add the timeLabel to the data item
              timeIndex: index,       // Use the index for X-axis positioning
            };
          })
          // Sort the data by listidx
          .sort((a: DataItem, b: DataItem) => a.listidx - b.listidx);  // Sort the data by listidx

        console.log("🎯 최종 변환된 데이터:", transformedData);  // Log the final transformed data
        setData(transformedData);

        // Check if there's a "t" in checktime and extract the corresponding time
        const reference = jsonData.find((item: any) => item.checktime === "b");
        if (reference) {
          const refDate = new Date(reference.localdatetime);
          const refDay = refDate.getDate();
          const refHour = refDate.getHours();
          const refTimeString = `${refDay}일 ${refHour}시`;  // Format for reference line

          console.log("Reference Time112 String:", refTimeString);  

          setReferenceTime(refTimeString);

          // Find the corresponding index for the reference time
          const refIndex = transformedData.findIndex((item) => item.timeLabel === refTimeString);
          if (refIndex !== -1) {
            setReferenceIndex(refIndex); // Set the reference index
          }
        }
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-lg">

      <LineChart width={600} height={300} data={data}>
        {/* Remove the vertical grid lines by setting vertical={false} */}
        <CartesianGrid stroke="gray" vertical={false} />

        <XAxis
          dataKey="timeLabel"
          interval={0} // 모든 라벨 표시
          tick={{ fill: "white", fontSize: 12 }} // 글씨 색상 및 크기 조정
          tickMargin={10} // X축과의 간격 조정
        />

        {/* Modify Y-axis ticks and range */}
        <YAxis 
          domain={[0, 16]} 
          ticks={[0, 2, 4, 6, 8, 10, 12, 14, 16]} 
          label={{
            value: "수위(EL.m)",
            angle: -90,  // 레이블의 각도를 0으로 설정 (수평 배치)
            position: "center",  // 레이블을 Y축의 중앙에 위치
            dx: -15,  // X축에서 레이블의 위치를 조금 왼쪽으로 이동
          }} 
          axisLine={false} 
          tickLine={false} />

        {/* 기준선 (예: 수위 10m 기준선) */}
        <ReferenceLine y={14} stroke="red" label="기준 수위" />

        {/* Dynamic reference line based on checktime */}
        {referenceIndex !== null && (
          <ReferenceLine
            x={referenceIndex} // Use the reference index for X-axis
            stroke="blue"
            strokeDasharray="3 3"
            label="기준선"
          />
        )}

        <Tooltip />

        {/* Remove the dot by setting dot={false} */}
        <Line type="monotone" dataKey="waterlevel" stroke="#00FF00" strokeWidth={2} dot={false} />
      </LineChart>
    </div>
  );
};

export default RainfallSideChart;
