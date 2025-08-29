import React, { useMemo } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  FaPlane,
  FaChartLine,
  FaExclamationTriangle,
  FaCheckCircle,
  FaGlobe,
  FaFlag,
} from "react-icons/fa";

const DashboardContainer = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
`;

const DashboardTitle = styled.h1`
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: 700;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 20px;
`;

const StatCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 15px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.2);
  }
`;

const StatIcon = styled.div`
  font-size: 24px;
  margin-bottom: 8px;
  opacity: 0.9;
`;

const StatValue = styled.div`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 12px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const LiveIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
`;

const PulseDot = styled.div`
  width: 8px;
  height: 8px;
  background: #4caf50;
  border-radius: 50%;
  animation: pulse 2s infinite;

  @keyframes pulse {
    0% {
      transform: scale(0.95);
      box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7);
    }

    70% {
      transform: scale(1);
      box-shadow: 0 0 0 10px rgba(76, 175, 80, 0);
    }

    100% {
      transform: scale(0.95);
      box-shadow: 0 0 0 0 rgba(76, 175, 80, 0);
    }
  }
`;

const Dashboard = ({ drones = [], isConnected = false }) => {
  // Add a second allowed drone for testing
  const allDrones = [
    ...drones,
    {
      id: "drone2",
      registration: "B-12345",
      altitude: 45,
      isAllowedToFly: true,
      pilot: "Ahmed",
      organization: "Sager Drone",
      coordinates: [35.95, 31.95], // Add coordinates for Jordan area
      yaw: 90,
      timestamp: Date.now(),
      path: [
        {
          coordinates: [35.95, 31.95],
          timestamp: Date.now(),
          altitude: 45,
        },
      ],
    },
  ];

  const stats = useMemo(() => {
    const totalDrones = allDrones.length;
    const allowedDrones = allDrones.filter(
      (drone) => drone.isAllowedToFly
    ).length;
    const notAllowedDrones = totalDrones - allowedDrones;
    const averageAltitude =
      totalDrones > 0
        ? Math.round(
            allDrones.reduce((sum, drone) => sum + drone.altitude, 0) /
              totalDrones
          )
        : 0;

    return {
      totalDrones,
      allowedDrones,
      notAllowedDrones,
      averageAltitude,
      isConnected,
    };
  }, [allDrones, isConnected]);

  return (
    <DashboardContainer>
      <DashboardTitle>
        <FaPlane style={{ marginRight: "10px" }} />
        Drone Command Center
      </DashboardTitle>

      <StatsGrid>
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatIcon>
            <FaGlobe />
          </StatIcon>
          <StatValue>{stats.totalDrones}</StatValue>
          <StatLabel>Total Drones</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatIcon>
            <FaFlag style={{ color: "#4CAF50" }} />
          </StatIcon>
          <StatValue>{stats.allowedDrones}</StatValue>
          <StatLabel>Allowed</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatIcon>
            <FaExclamationTriangle />
          </StatIcon>
          <StatValue>{stats.notAllowedDrones}</StatValue>
          <StatLabel>Not Allowed</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatIcon>
            <FaChartLine />
          </StatIcon>
          <StatValue>{stats.averageAltitude}m</StatValue>
          <StatLabel>Avg Altitude</StatLabel>
        </StatCard>
      </StatsGrid>

      <LiveIndicator>
        <PulseDot />
        {stats.isConnected ? "Live Data" : "Connecting..."}
      </LiveIndicator>
    </DashboardContainer>
  );
};

export default Dashboard;
