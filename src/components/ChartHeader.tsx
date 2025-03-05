import React, { useState } from "react";
import { CalendarIcon, Search } from "lucide-react";

const ChartHeader: React.FC = () => {
  const [minute, setMinute] = useState("00");
  const [hour, setHour] = useState("00");
  const [date, setDate] = useState(""); // 날짜 상태 추가

  return (
    <div className="chart-header">

      {/* 제목 추가 */}
       <h2>검색 주기 / 일시</h2>

      {/* 분 선택 드롭다운 */}
      <select value={minute} onChange={(e) => setMinute(e.target.value)}>
        {Array.from({ length: 60 }, (_, i) => (
          <option key={i} value={String(i).padStart(2, "0")}>
            {String(i).padStart(2, "0")} 분
          </option>
        ))}
      </select>

      {/* 달력 (날짜 선택) */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="date-picker"
      />
       {/* <CalendarIcon size={16} /> */}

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
        <Search size={10} />
      </button>
    </div>
  );
};

export default ChartHeader;
