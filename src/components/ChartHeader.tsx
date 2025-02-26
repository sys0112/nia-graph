import React, { useState } from "react";

const ChartHeader: React.FC = () => {
  const [minute, setMinute] = useState("00");
  const [hour, setHour] = useState("00");

  return (
    <div className="chart-header">
      {/* 시 선택 드롭다운 */}
      <select value={hour} onChange={(e) => setHour(e.target.value)}>
        {Array.from({ length: 24 }, (_, i) => (
          <option key={i} value={String(i).padStart(2, "0")}>
            {String(i).padStart(2, "0")} 시
          </option>
        ))}
      </select>

      {/* 분 선택 드롭다운 */}
      <select value={minute} onChange={(e) => setMinute(e.target.value)}>
        {Array.from({ length: 60 }, (_, i) => (
          <option key={i} value={String(i).padStart(2, "0")}>
            {String(i).padStart(2, "0")} 분
          </option>
        ))}
      </select>

      {/* 검색 버튼 */}
      <button className="search-button">
        🔍
      </button>
    </div>
  );
};

export default ChartHeader;
