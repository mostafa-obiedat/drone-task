import { useState, useEffect, useCallback, useMemo } from "react";
import { io } from "socket.io-client";
import { getConfig } from "../config/config";

// WebSocket connection configuration
const SOCKET_URL = getConfig().BACKEND.SOCKET_URL;

// Performance optimization: Batch updates to prevent excessive re-renders
const BATCH_UPDATE_INTERVAL = 100; // ms

export const useDroneData = () => {
  const [drones, setDrones] = useState(new Map());
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  // Memoized computation for red drone count
  const redDroneCount = useMemo(() => {
    let count = 0;
    for (const drone of drones.values()) {
      if (!drone.isAllowedToFly) {
        count++;
      }
    }
    return count;
  }, [drones]);

  // Process incoming drone data
  const processDroneData = useCallback(
    (data) => {
      if (data.type === "FeatureCollection" && data.features) {
        const newDrones = new Map();

        data.features.forEach((feature) => {
          const drone = {
            id: feature.properties.serial,
            registration: feature.properties.registration,
            name: feature.properties.Name,
            altitude: feature.properties.altitude,
            pilot: feature.properties.pilot,
            organization: feature.properties.organization,
            yaw: feature.properties.yaw,
            coordinates: feature.geometry.coordinates,
            timestamp: Date.now(),
            isAllowedToFly: feature.properties.registration.startsWith("B"),
            path: [], // Will store historical positions
          };

          // Get existing drone to preserve path history
          const existingDrone = drones.get(drone.id);
          if (existingDrone) {
            drone.path = [
              ...existingDrone.path,
              {
                coordinates: drone.coordinates,
                timestamp: drone.timestamp,
                altitude: drone.altitude,
              },
            ];

            // Limit path history to last 100 positions for performance
            const config = getConfig();
            if (drone.path.length > config.PERFORMANCE.MAX_PATH_HISTORY) {
              drone.path = drone.path.slice(
                -config.PERFORMANCE.MAX_PATH_HISTORY
              );
            }
          } else {
            // New drone - initialize path
            drone.path = [
              {
                coordinates: drone.coordinates,
                timestamp: drone.timestamp,
                altitude: drone.altitude,
              },
            ];
          }

          newDrones.set(drone.id, drone);
        });

        setDrones(newDrones);
      }
    },
    [drones]
  );

  // Initialize WebSocket connection
  useEffect(() => {
    const config = getConfig();
    const newSocket = io(SOCKET_URL, {
      transports: ["polling"],
      reconnection: true,
      reconnectionDelay: config.BACKEND.RECONNECTION_DELAY,
      reconnectionAttempts: config.BACKEND.RECONNECTION_ATTEMPTS,
    });

    newSocket.on("connect", () => {
      console.log("Connected to drone server");
      setIsConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Disconnected from drone server");
      setIsConnected(false);
    });

    newSocket.on("message", processDroneData);

    newSocket.on("connect_error", (error) => {
      console.error("Connection error:", error);
      setIsConnected(false);
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      newSocket.close();
    };
  }, [processDroneData]);

  // Cleanup function
  const disconnect = useCallback(() => {
    if (socket) {
      socket.close();
    }
  }, [socket]);

  // Get drone by ID
  const getDroneById = useCallback(
    (id) => {
      return drones.get(id);
    },
    [drones]
  );

  // Get all drones as array
  const dronesArray = useMemo(() => {
    return Array.from(drones.values());
  }, [drones]);

  return {
    drones: dronesArray,
    dronesMap: drones,
    redDroneCount,
    isConnected,
    disconnect,
    getDroneById,
  };
};
