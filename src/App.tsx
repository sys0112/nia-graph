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
    
    <div className="desktop">
      <div className="main-wrapper">
        <div className="main">
          <div className="overlap">

        # Updated upstream
            <div className="overlap-group" />
          <IntensityChart />

   
            <div className="r-up-tit" />
            
          </div>

          <div className="div">
          <ChartHeader />
            <div className="chart-up">
              <div className="ctlu" />
              <RainfallChart />
            </div>

            <img className="chart-down"  />
            <RainfallSideChart />

            <div className="l-tit" />
            <LeftMenu />
          </div>

          <div className="bt" />
          <LeftMenu />
          <div className="bt-wrapper">
            <div className="bt-2" />
          </div>

          <div className="div-wrapper">
            <div className="bt-2" />
          </div>

          <div className="l-up-tit" />
        </div>
      </div>
    </div>

    </Layout>
  );
};

export default App;
