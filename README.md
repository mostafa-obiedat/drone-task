# Drone Tracing System

A real-time drone tracking and monitoring system built with ReactJS, featuring live map visualization, WebSocket communication, and advanced drone fleet management.

## 🚀 Features

### Core Functionality

- **Live Drone Tracking**: Real-time position updates via WebSocket
- **Interactive Map**: Mapbox-powered map with satellite view
- **Drone Classification**: Automatic classification based on registration numbers
  - 🟢 **Green**: Drones with registration numbers starting with "B" (allowed to fly)
  - 🔴 **Red**: Drones with other registration numbers (not allowed to fly)
- **Flight Path Visualization**: Historical flight paths for each drone
- **Drone Orientation**: Yaw values displayed as directional arrows on the map

### User Interface

- **Responsive Design**: Mobile-first approach with collapsible side panel
- **Drone List Panel**: Searchable and filterable list of all active drones
- **Interactive Dashboard**: Real-time statistics and fleet overview
- **Red Drone Counter**: Bottom-right counter showing unauthorized drone count
- **Hover Popups**: Detailed drone information on map hover
- **Click Interactions**:
  - Click drone in list → Map centers on drone
  - Click drone on map → Highlights drone in list

### Performance Features

- **Optimized Rendering**: Handles thousands of drones without performance drop
- **Path History Management**: Limits path history to last 100 positions
- **Efficient State Management**: React Context + useReducer pattern
- **WebSocket Optimization**: Automatic reconnection and error handling

## 🛠️ Technology Stack

### Frontend

- **React 18**: Modern React with hooks and functional components
- **Styled Components**: CSS-in-JS styling solution
- **Framer Motion**: Smooth animations and transitions
- **Mapbox GL JS**: Interactive maps and geospatial visualization
- **Socket.IO Client**: Real-time WebSocket communication

### Architecture

- **Design Patterns**: Context API, Custom Hooks, Component Composition
- **State Management**: React Context + useReducer for global state
- **Performance**: React.memo, useMemo, useCallback optimizations
- **Responsive Design**: Mobile-first CSS with breakpoints

## 📋 Prerequisites

- Node.js 16+
- npm or yarn
- Mapbox access token (free tier available)
- Backend server running (included in this project)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd drone-tracing-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Mapbox

1. Get a free Mapbox access token from [mapbox.com](https://mapbox.com)
2. Replace the placeholder token in `src/components/DroneMap.js`:

```javascript
mapboxgl.accessToken = "YOUR_MAPBOX_ACCESS_TOKEN_HERE";
```

### 4. Start Backend Server

```bash
cd Sager-Task-Backend
npm install
npm start
```

The backend will run on `http://localhost:9013`

### 5. Start Frontend Application

```bash
# In the root directory
npm start
```

The frontend will run on `http://localhost:3000`

## 🎯 Usage

### Starting the System

1. Ensure the backend server is running (`npm start` in backend directory)
2. Start the frontend application (`npm start` in root directory)
3. Open your browser to `http://localhost:3000`

### Using the Interface

- **Side Panel**: Toggle with the ☰ button on mobile
- **Drone List**: Click any drone to center the map on it
- **Map Interaction**: Hover over drones for detailed information
- **Search & Filter**: Use the search bar and filter buttons in the drone list
- **Real-time Updates**: Drones update every second with live data

### Understanding the Display

- **Green Drones**: Registration numbers starting with "B" (e.g., SG-BA)
- **Red Drones**: All other registration numbers (e.g., SG-AA, SG-CA)
- **Flight Paths**: Colored lines showing recent drone movement
- **Orientation Arrows**: White arrows indicating drone yaw/direction

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.js    # Fleet overview dashboard
│   ├── DroneList.js    # Drone list with search/filter
│   ├── DroneMap.js     # Mapbox map component
│   └── RedDroneCounter.js # Red drone counter
├── context/            # React Context providers
│   └── DroneContext.js # Global drone state management
├── hooks/              # Custom React hooks
│   └── useDroneData.js # WebSocket and drone data management
├── App.js              # Main application component
└── index.js            # Application entry point
```

## 🔧 Configuration

### WebSocket Connection

The frontend connects to the backend at `http://localhost:9013`. To change this:

```javascript
// src/hooks/useDroneData.js
const SOCKET_URL = "YOUR_BACKEND_URL";
```

### Map Settings

Customize map appearance in `src/components/DroneMap.js`:

```javascript
// Map style (satellite, streets, dark, light)
style: "mapbox://styles/mapbox/satellite-v9";

// Default center coordinates
center: [35.93131881204147, 31.94878648036645];

// Default zoom level
zoom: 10;
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

1. Add to `package.json`:

```json
{
  "homepage": "https://yourusername.github.io/your-repo-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

2. Install gh-pages:

```bash
npm install --save-dev gh-pages
```

3. Deploy:

```bash
npm run deploy
```

## 🧪 Testing

```bash
npm test
```

## 📱 Responsive Design

The application is fully responsive with:

- **Desktop**: Full side panel + map layout
- **Tablet**: Collapsible side panel
- **Mobile**: Hamburger menu with slide-out panel

## 🔒 Security Considerations

- WebSocket connection uses CORS configuration
- No sensitive data stored in frontend
- Mapbox token should be kept secure in production

## 🐛 Troubleshooting

### Common Issues

1. **Map not loading**: Check Mapbox access token
2. **No drone data**: Ensure backend server is running
3. **Connection errors**: Check WebSocket URL configuration
4. **Performance issues**: Monitor drone count and path history limits

### Debug Mode

Enable console logging for debugging:

```javascript
// src/hooks/useDroneData.js
console.log("Drone data received:", data);
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Backend server provided by Sager Task
- Mapbox for mapping services
- React community for excellent tooling
- Socket.IO for real-time communication

---

**Happy Coding! 🚁✨**
