import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import DroneMap from "./components/DroneMap";
import DroneList from "./components/DroneList";
import Dashboard from "./components/Dashboard";
import RedDroneCounter from "./components/RedDroneCounter";
import { useDroneData } from "./hooks/useDroneData";
import { DroneProvider } from "./context/DroneContext";

const AppContainer = styled.div`
  display: flex;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  min-height: 100vh; /* Ensure it takes full height */
`;

const SidePanel = styled(motion.div)`
  width: 350px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    position: absolute;
    z-index: 1000;
    height: 100%;
    transform: translateX(${(props) => (props.isOpen ? "0" : "-100%")});
    transition: transform 0.3s ease;
  }
`;

const MobileToggle = styled.button`
  display: none;
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 1001;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

function App() {
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);
  const { drones, redDroneCount, isConnected } = useDroneData();

  const toggleSidePanel = () => {
    setIsSidePanelOpen(!isSidePanelOpen);
  };

  return (
    <DroneProvider>
      <AppContainer>
        <MobileToggle onClick={toggleSidePanel}>☰</MobileToggle>

        <SidePanel
          isOpen={isSidePanelOpen}
          initial={{ x: -350 }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Dashboard drones={drones} isConnected={isConnected} />
          <DroneList drones={drones} />
        </SidePanel>

        <MainContent>
          <DroneMap drones={drones} />
          <RedDroneCounter count={redDroneCount} />
        </MainContent>
      </AppContainer>
    </DroneProvider>
  );
}

export default App;
