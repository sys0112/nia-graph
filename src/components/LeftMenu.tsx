// src/components/LeftMenu.tsx

import React from "react";

const LeftMenu: React.FC = () => {
  const currentTime = new Date();
  const formattedTime = `${String(currentTime.getHours()).padStart(2, "0")}:${String(currentTime.getMinutes()).padStart(2, "0")}`;

  return (
    <div className="left-menu">
      <h3>안전상태</h3>
      <p>위험</p>
      
      <h3>하천계획홍수위</h3>
      <p>19.00</p>
      
      <h3>분석시간</h3>
      <p>2025-02-26 {formattedTime}</p>

      <h3>현재시간</h3>
      <p>{formattedTime} 분</p>
    </div>
  );
};

export default LeftMenu;
