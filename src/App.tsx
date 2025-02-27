import "./App.css";
import React from "react";
import Layout from "./components/Layout";
import RainfallChart from "./components/RainfallChart";
import IntensityChart from "./components/IntensityChart";
import RainfallSideChart from "./components/RainfallSideChart";
import ChartHeader from "./components/ChartHeader"; // 추가
import LeftMenu from "./components/LeftMenu"; // 추가

const App: React.FC = () => {
  return (
    <Layout>
      <div className="main-container">

        {/* Grid for header and content */}
        <div className="frame">
          {/* LeftMenu on the left side */}
          <div className="left-menu">
            <LeftMenu />
          </div>

          {/* Header (ChartHeader) */}
          <div className="header-1">
            <ChartHeader />
          </div>

          {/* Chart components */}
          <div className="div-1">
            <RainfallChart />
          </div>
          <div className="div-2">
            <RainfallSideChart />
          </div>
          <div className="div-3">
            <IntensityChart />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
