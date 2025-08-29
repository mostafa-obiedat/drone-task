import React, { useState, useMemo } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { useDroneContext } from "../context/DroneContext";
import {
  FaPlane,
  FaSearch,
  FaFilter,
  FaEye,
  FaEyeSlash,
  FaFlag,
} from "react-icons/fa";

const ListContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.95);
  overflow: hidden;
`;

const ListHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
`;

const ListTitle = styled.h2`
  margin: 0 0 10px 0;
  font-size: 18px;
  font-weight: 600;
`;

const SearchContainer = styled.div`
  position: relative;
  margin-bottom: 15px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 10px 15px 10px 40px;
  border: none;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 14px;

  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }

  &:focus {
    outline: none;
    background: rgba(255, 255, 255, 0.3);
  }
`;

const SearchIcon = styled(FaSearch)`
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.7);
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 15px;
  background: ${(props) =>
    props.active ? "rgba(255, 255, 255, 0.3)" : "rgba(255, 255, 255, 0.1)"};
  color: white;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const DroneListContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 10px;
`;

const DroneItem = styled(motion.div)`
  background: white;
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 4px solid
    ${(props) => (props.isAllowedToFly ? "#4CAF50" : "#F44336")};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }

  ${(props) =>
    props.isSelected &&
    `
    background: #e3f2fd;
    border-left-color: #2196F3;
  `}

  ${(props) =>
    props.isHighlighted &&
    `
    background: #fff3e0;
    border-left-color: #FF9800;
  `}
`;

const DroneHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const DroneRegistration = styled.div`
  font-weight: 600;
  font-size: 16px;
  color: ${(props) => (props.isAllowedToFly ? "#2E7D32" : "#D32F2F")};
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  background: ${(props) => (props.isAllowedToFly ? "#E8F5E8" : "#FFEBEE")};
  color: ${(props) => (props.isAllowedToFly ? "#2E7D32" : "#D32F2F")};
`;

const DroneDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  font-size: 12px;
  color: #666;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const DroneIcon = styled(FaPlane)`
  color: ${(props) => (props.isAllowedToFly ? "#4CAF50" : "#F44336")};
  font-size: 16px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #999;
`;

const EmptyStateIcon = styled(FaPlane)`
  font-size: 48px;
  margin-bottom: 20px;
  opacity: 0.3;
`;

const DroneList = ({ drones }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all"); // all, allowed, not-allowed
  const { selectDrone, selectedDrone, highlightedDrone } = useDroneContext();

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

  // Filter and search drones
  const filteredDrones = useMemo(() => {
    let filtered = allDrones;

    // Apply status filter
    if (filter === "allowed") {
      filtered = filtered.filter((drone) => drone.isAllowedToFly);
    } else if (filter === "not-allowed") {
      filtered = filtered.filter((drone) => !drone.isAllowedToFly);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (drone) =>
          drone.registration.toLowerCase().includes(searchTerm.toLowerCase()) ||
          drone.pilot.toLowerCase().includes(searchTerm.toLowerCase()) ||
          drone.organization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [allDrones, filter, searchTerm]);

  const handleDroneClick = (drone) => {
    selectDrone(drone);
  };

  const getFlightTime = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  return (
    <ListContainer>
      <ListHeader>
        <ListTitle>
          <DroneIcon /> Drone Fleet
        </ListTitle>

        <SearchContainer>
          <SearchIcon />
          <SearchInput
            type="text"
            placeholder="Search drones..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchContainer>

        <FilterContainer>
          <FilterButton
            active={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All ({allDrones.length})
          </FilterButton>
          <FilterButton
            active={filter === "allowed"}
            onClick={() => setFilter("allowed")}
          >
            Allowed ({allDrones.filter((d) => d.isAllowedToFly).length})
          </FilterButton>
          <FilterButton
            active={filter === "not-allowed"}
            onClick={() => setFilter("not-allowed")}
          >
            Not Allowed ({allDrones.filter((d) => !d.isAllowedToFly).length})
          </FilterButton>
        </FilterContainer>
      </ListHeader>

      <DroneListContent>
        <AnimatePresence>
          {filteredDrones.length === 0 ? (
            <EmptyState>
              <EmptyStateIcon />
              <div>No drones found</div>
              <div style={{ fontSize: "12px", marginTop: "5px" }}>
                {searchTerm
                  ? "Try adjusting your search"
                  : "Drones will appear here when connected"}
              </div>
            </EmptyState>
          ) : (
            filteredDrones.map((drone) => (
              <DroneItem
                key={drone.id}
                isAllowedToFly={drone.isAllowedToFly}
                isSelected={selectedDrone?.id === drone.id}
                isHighlighted={highlightedDrone?.id === drone.id}
                onClick={() => handleDroneClick(drone)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <DroneHeader>
                  <DroneRegistration isAllowedToFly={drone.isAllowedToFly}>
                    {drone.registration}
                  </DroneRegistration>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {drone.isAllowedToFly && (
                      <FaFlag style={{ color: "#4CAF50", fontSize: "16px" }} />
                    )}
                    <StatusBadge isAllowedToFly={drone.isAllowedToFly}>
                      {drone.isAllowedToFly ? "Allowed" : "Not Allowed"}
                    </StatusBadge>
                  </div>
                </DroneHeader>

                <DroneDetails>
                  <DetailItem>
                    <strong>Pilot:</strong> {drone.pilot}
                  </DetailItem>
                  <DetailItem>
                    <strong>Altitude:</strong> {drone.altitude}m
                  </DetailItem>
                  <DetailItem>
                    <strong>Flight Time:</strong>{" "}
                    {getFlightTime(drone.timestamp)}
                  </DetailItem>
                  <DetailItem>
                    <strong>Yaw:</strong> {drone.yaw}°
                  </DetailItem>
                </DroneDetails>
              </DroneItem>
            ))
          )}
        </AnimatePresence>
      </DroneListContent>
    </ListContainer>
  );
};

export default DroneList;
