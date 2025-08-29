import React, { createContext, useContext, useReducer } from "react";

// Action types
const SET_SELECTED_DRONE = "SET_SELECTED_DRONE";
const SET_HIGHLIGHTED_DRONE = "SET_HIGHLIGHTED_DRONE";
const CLEAR_SELECTIONS = "CLEAR_SELECTIONS";

// Initial state
const initialState = {
  selectedDrone: null,
  highlightedDrone: null,
};

// Reducer function
const droneReducer = (state, action) => {
  switch (action.type) {
    case SET_SELECTED_DRONE:
      return {
        ...state,
        selectedDrone: action.payload,
        highlightedDrone: null, // Clear highlight when selecting
      };
    case SET_HIGHLIGHTED_DRONE:
      return {
        ...state,
        highlightedDrone: action.payload,
      };
    case CLEAR_SELECTIONS:
      return {
        ...state,
        selectedDrone: null,
        highlightedDrone: null,
      };
    default:
      return state;
  }
};

// Create context
const DroneContext = createContext();

// Provider component
export const DroneProvider = ({ children }) => {
  const [state, dispatch] = useReducer(droneReducer, initialState);

  const selectDrone = (drone) => {
    dispatch({ type: SET_SELECTED_DRONE, payload: drone });
  };

  const highlightDrone = (drone) => {
    dispatch({ type: SET_HIGHLIGHTED_DRONE, payload: drone });
  };

  const clearSelections = () => {
    dispatch({ type: CLEAR_SELECTIONS });
  };

  const value = {
    ...state,
    selectDrone,
    highlightDrone,
    clearSelections,
  };

  return (
    <DroneContext.Provider value={value}>{children}</DroneContext.Provider>
  );
};

// Custom hook to use the context
export const useDroneContext = () => {
  const context = useContext(DroneContext);
  if (!context) {
    throw new Error("useDroneContext must be used within a DroneProvider");
  }
  return context;
};
