import React from "react";
import Layout from "./components/Layout";
import RainfallChart from "./components/RainfallChart";
import IntensityChart from "./components/IntensityChart";
import RainfallSideChart from "./components/RainfallSideChart";


const App: React.FC = () => {
  return (
    <Layout>
<div className="frame">
      <div className="div">
        <div className="overlap">
          <div className="div-2" />

          <div className="div-3" />
        </div>

        <div className="overlap-group">
          <div className="div-4" >
          </div>

          <div className="div-5" />

          <div className="div-6" ><RainfallChart /></div>
        </div>

        <div className="div-7" />

        <div className="div-8" ><RainfallSideChart /></div>

        <div className="div-9" />

        <div className="div-10" ><IntensityChart /></div>
      </div>
    </div>      
    </Layout>

  );
};

export default App;
