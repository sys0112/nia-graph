import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ReferenceLine } from "recharts";

interface DataItem {
  time: string;
  timeLabel: string;
  rainfall: number;
  listidx: number;
}

const RainfallChart: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:50013/flood/result")
      .then((response) => response.json())
      .then((jsonData) => {
        console.log("📌 원본 데이터:", jsonData); // 원본 데이터 확인

        const seenTimes = new Set<string>(); // 중복 체크용 Set

        const transformedData: DataItem[] = jsonData.map((item: any) => {
          const date = new Date(item.localdatetime);
          const day = date.getDate();
          const hour = date.getHours();
          const timeStr = `${day}일 ${hour}시`;

          // 같은 시간대의 첫 번째 항목만 라벨 표시
          const timeLabel = seenTimes.has(timeStr) ? "" : timeStr;
          seenTimes.add(timeStr);

          return {
            time: timeStr,
            timeLabel,
            rainfall: item.rainfall,
            listidx: item.listidx,
          };
        });

        console.log("🎯 최종 변환된 데이터:", transformedData); // 최종 변환 데이터 확인
        setData(transformedData);
      })
      .catch((error) => console.error("❌ 데이터 가져오기 실패:", error));
  }, []);

  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
      <h2 className="text-lg font-bold mb-2 text-white">강수량 차트</h2>

      <BarChart width={600} height={300} data={data}>
        <XAxis
          dataKey="timeLabel"
          interval={0} // 모든 라벨 표시
          tick={{ fill: "white", fontSize: 12 }} // 글씨 색상 및 크기 조정
          tickMargin={10} // X축과의 간격 조정
        />
        <YAxis domain={[0, 50]} ticks={[0, 25, 50]} reversed={true} axisLine={false} tickLine={false} />
        <Tooltip />

        {/* Y축 기준선 (실선 3줄 추가) */}
        <ReferenceLine y={0} stroke="white" strokeDasharray="3 3" strokeOpacity={0.5} />
        <ReferenceLine y={25} stroke="white" strokeDasharray="3 3" strokeOpacity={0.5} />
        <ReferenceLine y={50} stroke="white" strokeDasharray="3 3" strokeOpacity={0.5} />

        <Bar dataKey="rainfall" fill="#4C9AFF" />
      </BarChart>
    </div>
  );
};

export default RainfallChart;
