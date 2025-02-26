import "./App.css";
import React from "react";
import Layout from "./components/Layout";
import RainfallChart from "./components/RainfallChart";
import IntensityChart from "./components/IntensityChart";
import RainfallSideChart from "./components/RainfallSideChart";
import ChartHeader from "./components/ChartHeader"; // 추가


const App: React.FC = () => {
  return (
    <Layout>

  <div>
        <div className="header-1" ><ChartHeader /></div>
  </div>
  <div className="frame">

        <div className="div-1" ><RainfallChart /></div>

        <div className="div-2" ><RainfallSideChart /></div>

        <div className="div-3" ><IntensityChart /></div>
  </div>
     
    </Layout>

  );
};

export default App;
