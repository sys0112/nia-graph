-- tbNomoList 테이블
CREATE TABLE tbNomoList (
    Idx SERIAL PRIMARY KEY,
    LocalDateTime TIMESTAMP NOT NULL,
    SimulationStartDate TIMESTAMP NOT NULL,
    SimulationEndDate TIMESTAMP NOT NULL,
    TotalRainfall DOUBLE PRECISION NOT NULL
);

-- tbNomoResult 테이블
CREATE TABLE tbNomoResult (
    ListIdx SERIAL PRIMARY KEY,
    SiteName VARCHAR(255) NOT NULL,
    Duration DOUBLE PRECISION NOT NULL,
    TotalRainfall DOUBLE PRECISION NOT NULL,
    RainFallIntensity DOUBLE PRECISION NOT NULL,
    NomoValue DOUBLE PRECISION NOT NULL,
    IsAlarm CHAR(1) CHECK (IsAlarm IN ('Y', 'N')) NOT NULL
);

-- tbSimulationList 테이블
CREATE TABLE tbSimulationList (
    Idx SERIAL PRIMARY KEY,
    LocalDateTime TIMESTAMP NOT NULL,
    SimulationStartDate TIMESTAMP NOT NULL,
    SimulationEndDate TIMESTAMP NOT NULL,
    SimulationType VARCHAR(10) CHECK (SimulationType IN ('Auto', 'Manual')) NOT NULL,
    RainfallType VARCHAR(10) CHECK (RainfallType IN ('RealTime', 'Forecast')) NOT NULL,
    TotalRainfall DOUBLE PRECISION NOT NULL,
    RainDistribution TEXT NOT NULL,
    CompleteYN CHAR(3) CHECK (CompleteYN IN ('YES', 'NO')) NOT NULL
);

-- tbSimulation_WaterLevel 테이블
CREATE TABLE tbSimulation_WaterLevel (
    ListIdx SERIAL PRIMARY KEY,
    JunctionID VARCHAR(255) NOT NULL,
    Seq INT NOT NULL,
    LocalDateTime TIMESTAMP NOT NULL,
    WaterLevel DOUBLE PRECISION NOT NULL,
    Discharge DOUBLE PRECISION NOT NULL
);

-- tbFloodMapList 테이블 (침수지도 선정)
CREATE TABLE tbFloodMapList (
    Idx SERIAL PRIMARY KEY,
    LocalDateTime TIMESTAMP NOT NULL,
    SimulationStartDate TIMESTAMP NOT NULL,
    SimulationEndDate TIMESTAMP NOT NULL,
    TotalRainfall DOUBLE PRECISION NOT NULL
);

-- tbFloodResult 테이블 (침수지도 결과)
CREATE TABLE tbFloodResult (
    ListIdx SERIAL PRIMARY KEY,
    LocalDateTime TIMESTAMP NOT NULL,
    Duration VARCHAR(50) NOT NULL,
    Rainfall DOUBLE PRECISION NOT NULL
);
