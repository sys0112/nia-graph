import React from "react";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* <aside className="w-1/5 p-4 bg-gray-800">안전 상태 패널</aside> */}
      <main className="flex-1 p-4">{children}</main>
      {/* <aside className="w-1/4 p-4 bg-gray-800">강우 강도 차트</aside> */}
    </div>
  );
};

export default Layout;
