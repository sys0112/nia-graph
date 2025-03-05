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

          <div className="bt-1">bt1</div>
          <LeftMenu />

          <div className="div-wrapper">
          </div>
          
          <div className="bt-2">bt2</div>

          <div className="bt-3">bt3</div>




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


          <div className="l-up-tit" />
        </div>
      </div>
    </div>

    </Layout>
  );
};

export default App;
