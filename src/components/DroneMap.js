import React, {
  useEffect,
  useRef,
  useCallback,
  useMemo,
  useState,
} from "react";
import styled from "styled-components";
import { useDroneContext } from "../context/DroneContext";
import { getConfig } from "../config/config";

// Custom drone marker component
const DroneMarker = styled.div`
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 3px solid white;
  cursor: pointer;
  transform: translate(-50%, -50%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  transition: all 0.2s ease;

  &:hover {
    transform: translate(-50%, -50%) scale(1.2);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  }
`;

const DronePath = styled.div`
  position: absolute;
  height: 3px;
  background: linear-gradient(90deg, transparent, currentColor, transparent);
  transform-origin: left center;
  opacity: 0.7;
`;

const DronePopup = styled.div`
  position: absolute;
  background: white;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  min-width: 200px;
  font-family: Arial, sans-serif;

  h4 {
    margin: 0 0 8px 0;
    color: #333;
    font-size: 14px;
  }

  p {
    margin: 4px 0;
    color: #666;
    font-size: 12px;
  }

  .status {
    font-weight: bold;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 11px;
    text-align: center;
    margin-top: 8px;
  }

  .allowed {
    background: #e8f5e8;
    color: #2e7d32;
  }

  .not-allowed {
    background: #ffebee;
    color: #c62828;
  }
`;

// Using OpenStreetMap instead of Mapbox (no token needed)

const MapContainer = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  min-height: 400px; /* Ensure minimum height */
`;

const MapOverlay = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  padding: 10px;
  border-radius: 8px;
  font-size: 12px;
  z-index: 1000;
`;

const DroneMap = ({ drones }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const { selectDrone, highlightDrone, selectedDrone } = useDroneContext();

  // Process drone data for map display
  const mapData = useMemo(() => {
    // Add mock drone to the map data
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

    return allDrones.map((drone) => {
      // Debug: Log the original coordinates
      console.log(
        `Drone ${drone.registration} coordinates:`,
        drone.coordinates
      );

      const mapX = ((drone.coordinates[1] - 31.8) / 0.2) * 100;
      const mapY = ((36.0 - drone.coordinates[0]) / 0.2) * 100;

      // Debug: Log the calculated map positions
      console.log(`Drone ${drone.registration} map position:`, { mapX, mapY });

      return {
        ...drone,
        mapX,
        mapY,
      };
    });
  }, [drones]);

  // State for popup
  const [popup, setPopup] = useState(null);
  const [hoveredDrone, setHoveredDrone] = useState(null);

  // Initialize map with OpenStreetMap
  useEffect(() => {
    if (map.current) return;

    console.log("Initializing OpenStreetMap");

    // Create a simple map container with OpenStreetMap
    const mapDiv = mapContainer.current;
    mapDiv.innerHTML = `
             <iframe 
         src="https://www.openstreetmap.org/export/embed.html?bbox=31.8,35.8,32.0,36.0&layer=mapnik&marker=35.93,31.94" 
         width="100%" 
         height="100%" 
         frameborder="0" 
         scrolling="no" 
         marginheight="0" 
         marginwidth="0"
         title="Drone Map"
       ></iframe>
    `;

    console.log("OpenStreetMap loaded successfully!");
    map.current = { type: "osm" }; // Mark as initialized

    return () => {
      if (map.current && map.current.type === "osm") {
        mapContainer.current.innerHTML = "";
        map.current = null;
      }
    };
  }, []);

  // Render drone markers and paths
  const renderDroneMarkers = useCallback(() => {
    if (!mapContainer.current) return;

    console.log("Rendering drone markers:", mapData);
    console.log("Map container:", mapContainer.current);

    // Clear existing markers
    const existingMarkers = mapContainer.current.querySelectorAll(
      ".drone-marker, .drone-path"
    );
    existingMarkers.forEach((marker) => marker.remove());

    // Add drone markers
    mapData.forEach((drone) => {
      // Create marker
      const marker = document.createElement("div");
      marker.className = "drone-marker";

      // Debug: Check if drone is on screen
      if (
        drone.mapX < 0 ||
        drone.mapX > 100 ||
        drone.mapY < 0 ||
        drone.mapY > 100
      ) {
        console.log(`⚠️ Drone ${drone.registration} is OFF SCREEN:`, {
          mapX: drone.mapX,
          mapY: drone.mapY,
        });
      } else {
        console.log(`✅ Drone ${drone.registration} is ON SCREEN:`, {
          mapX: drone.mapX,
          mapY: drone.mapY,
        });
      }
      marker.style.cssText = `
        position: absolute;
        left: ${drone.mapX}%;
        top: ${drone.mapY}%;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background-color: ${drone.isAllowedToFly ? "#4CAF50" : "#F44336"};
        border: 3px solid white;
        cursor: pointer;
        transform: translate(-50%, -50%);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        transition: all 0.2s ease;
      `;

      // Add hover effects
      marker.addEventListener("mouseenter", () => {
        setHoveredDrone(drone);
        marker.style.transform = "translate(-50%, -50%) scale(1.2)";
        marker.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.4)";
      });

      marker.addEventListener("mouseleave", () => {
        setHoveredDrone(null);
        marker.style.transform = "translate(-50%, -50%) scale(1)";
        marker.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
      });

      // Add click event
      marker.addEventListener("click", () => {
        selectDrone(drone);
        setPopup({
          drone,
          x: drone.mapX,
          y: drone.mapY,
        });
      });

      mapContainer.current.appendChild(marker);

      // Create flight path if drone has history
      if (drone.path && drone.path.length > 1) {
        console.log(
          `Creating path for drone ${drone.registration}:`,
          drone.path
        );

        const pathElement = document.createElement("div");
        pathElement.className = "drone-path";

        // Calculate path dimensions and position for Jordan area
        const startPoint = drone.path[0];
        const endPoint = drone.path[drone.path.length - 1];
        const startX = ((startPoint.coordinates[1] - 31.8) / 0.2) * 100;
        const startY = ((36.0 - startPoint.coordinates[0]) / 0.2) * 100;
        const endX = ((endPoint.coordinates[1] - 31.8) / 0.2) * 100;
        const endY = ((36.0 - endPoint.coordinates[0]) / 0.2) * 100;

        const length = Math.sqrt(
          Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
        );
        const angle =
          (Math.atan2(endY - startY, endX - startX) * 180) / Math.PI;

        console.log(`Path for ${drone.registration}:`, {
          startX,
          startY,
          endX,
          endY,
          length,
          angle,
          startCoords: startPoint.coordinates,
          endCoords: endPoint.coordinates,
        });

        pathElement.style.cssText = `
           position: absolute;
           left: ${startX}%;
           top: ${startY}%;
           width: ${length}%;
           height: 6px;
           background: ${drone.isAllowedToFly ? "#4CAF50" : "#F44336"};
           transform: translate(-50%, -50%) rotate(${angle}deg);
           transform-origin: left center;
           opacity: 0.9;
           z-index: 999;
           border-radius: 3px;
         `;

        mapContainer.current.appendChild(pathElement);
        console.log(`Path element added for ${drone.registration}`);
      } else {
        console.log(
          `No path for drone ${drone.registration} - path length:`,
          drone.path?.length
        );
      }
    });
  }, [mapData, selectDrone]);

  // Update markers when drone data changes
  useEffect(() => {
    if (map.current && map.current.type === "osm") {
      renderDroneMarkers();
    }
  }, [mapData, renderDroneMarkers]);

  return (
    <MapContainer>
      <div
        ref={mapContainer}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
        }}
      />

      {/* Drone Popup */}
      {popup && (
        <DronePopup
          style={{
            left: `${popup.x}%`,
            top: `${popup.y - 10}%`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <h4>🚁 {popup.drone.registration}</h4>
          <p>
            <strong>Pilot:</strong> {popup.drone.pilot}
          </p>
          <p>
            <strong>Altitude:</strong> {popup.drone.altitude}m
          </p>
          <p>
            <strong>Yaw:</strong> {popup.drone.yaw}°
          </p>
          <p>
            <strong>Organization:</strong> {popup.drone.organization}
          </p>
          <div
            className={`status ${
              popup.drone.isAllowedToFly ? "allowed" : "not-allowed"
            }`}
          >
            {popup.drone.isAllowedToFly
              ? "🟢 ALLOWED TO FLY"
              : "🔴 NOT ALLOWED"}
          </div>
          <button
            onClick={() => setPopup(null)}
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              background: "none",
              border: "none",
              fontSize: "16px",
              cursor: "pointer",
              color: "#999",
            }}
          >
            ×
          </button>
        </DronePopup>
      )}

      {/* Hover Tooltip */}
      {hoveredDrone && !popup && (
        <DronePopup
          style={{
            left: `${hoveredDrone.mapX}%`,
            top: `${hoveredDrone.mapY - 8}%`,
            transform: "translate(-50%, -100%)",
            fontSize: "11px",
            padding: "8px",
            minWidth: "150px",
          }}
        >
          <h4 style={{ margin: "0 0 4px 0", fontSize: "12px" }}>
            {hoveredDrone.registration}
          </h4>
          <p style={{ margin: "2px 0", fontSize: "10px" }}>
            Alt: {hoveredDrone.altitude}m | Pilot: {hoveredDrone.pilot}
          </p>
        </DronePopup>
      )}

      <MapOverlay>
        <div>Drones: {drones.length}</div>
        <div>Connected: {drones.length > 0 ? "✅" : "❌"}</div>
        <div>
          Map Container Size: {mapContainer.current?.offsetWidth} x{" "}
          {mapContainer.current?.offsetHeight}
        </div>
        <div>Hover over drones for info</div>
        <div>Click to select drone</div>
      </MapOverlay>
    </MapContainer>
  );
};

export default DroneMap;
