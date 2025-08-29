// Application Configuration
export const CONFIG = {
  // Mapbox Configuration
  MAPBOX: {
    ACCESS_TOKEN:
      "pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndGVqcmZxNnEifQ.rRcELF484BziCI9_xxghdQ", // Demo token for testing
    STYLE: "mapbox://styles/mapbox/outdoors-v12", // Try outdoors style - more reliable
    DEFAULT_CENTER: [-122.4194, 37.7749], // San Francisco coordinates
    DEFAULT_ZOOM: 10,
    MAX_ZOOM: 20,
  },

  // Backend Configuration
  BACKEND: {
    SOCKET_URL: "http://localhost:9013",
    RECONNECTION_DELAY: 1000,
    RECONNECTION_ATTEMPTS: 5,
  },

  // Performance Configuration
  PERFORMANCE: {
    MAX_PATH_HISTORY: 100, // Maximum path points to store per drone
    BATCH_UPDATE_INTERVAL: 100, // ms between batch updates
    ANIMATION_DURATION: 2000, // ms for map animations
  },

  // UI Configuration
  UI: {
    SIDE_PANEL_WIDTH: 350,
    MOBILE_BREAKPOINT: 768,
    ANIMATION_DELAYS: {
      DASHBOARD: 100,
      STATS: 200,
      LIST_ITEMS: 300,
    },
  },

  // Drone Classification Rules
  DRONE_RULES: {
    ALLOWED_PREFIX: "B", // Drones with registration starting with 'B' are allowed
    COLORS: {
      ALLOWED: "#4CAF50", // Green
      NOT_ALLOWED: "#F44336", // Red
    },
  },
};

// Helper function to get environment-specific config
export const getConfig = () => {
  // In production, you might want to load from environment variables
  if (process.env.NODE_ENV === "production") {
    return {
      ...CONFIG,
      MAPBOX: {
        ...CONFIG.MAPBOX,
        ACCESS_TOKEN:
          process.env.REACT_APP_MAPBOX_ACCESS_TOKEN ||
          CONFIG.MAPBOX.ACCESS_TOKEN,
      },
      BACKEND: {
        ...CONFIG.BACKEND,
        SOCKET_URL:
          process.env.REACT_APP_BACKEND_URL || CONFIG.BACKEND.SOCKET_URL,
      },
    };
  }

  return CONFIG;
};

export default CONFIG;
