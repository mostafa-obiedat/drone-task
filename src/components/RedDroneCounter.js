import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";

const CounterContainer = styled(motion.div)`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
  color: white;
  padding: 20px;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 32px rgba(244, 67, 54, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 12px 40px rgba(244, 67, 54, 0.6);
  }

  @media (max-width: 768px) {
    bottom: 20px;
    right: 20px;
    width: 70px;
    height: 70px;
    padding: 15px;
  }
`;

const WarningIcon = styled(FaExclamationTriangle)`
  font-size: 20px;
  margin-bottom: 5px;
  opacity: 0.9;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const CountNumber = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 1;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const CountLabel = styled.div`
  font-size: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.8;
  text-align: center;
  line-height: 1;

  @media (max-width: 768px) {
    font-size: 7px;
  }
`;

const PulseRing = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border: 2px solid rgba(244, 67, 54, 0.6);
  border-radius: 50%;
  animation: pulse-ring 2s infinite;

  @keyframes pulse-ring {
    0% {
      transform: scale(0.8);
      opacity: 1;
    }
    100% {
      transform: scale(1.2);
      opacity: 0;
    }
  }
`;

const RedDroneCounter = ({ count }) => {
  return (
    <CounterContainer
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: 0.5,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {count > 0 && <PulseRing />}
      <WarningIcon />
      <CountNumber>{count}</CountNumber>
      <CountLabel>Red</CountLabel>
    </CounterContainer>
  );
};

export default RedDroneCounter;
