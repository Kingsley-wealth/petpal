// src/App.js
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/auth/Login";
import Dashboard from "./components/dashboard/Dashboard";
import HealthTracker from "./components/health/HealthTracker";
import TrainingLog from "./components/training/TrainingLog";
import AIChat from "./components/chat/AIChat";
import BlockchainWallet from "./components/blockchain/BlockchainWallet";
import NavBar from "./components/NavBar";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <Dashboard onLogout={handleLogout} />
              ) : (
                <Navigate to="/" />
              )
            }
          />
          <Route
            path="/health"
            element={
              isAuthenticated ? <HealthTracker /> : <Navigate to="/" />
            }
          />
          <Route
            path="/training"
            element={
              isAuthenticated ? <TrainingLog /> : <Navigate to="/" />
            }
          />
          <Route
            path="/chat"
            element={isAuthenticated ? <AIChat /> : <Navigate to="/" />}
          />
          <Route
            path="/blockchain"
            element={
              isAuthenticated ? <BlockchainWallet /> : <Navigate to="/" />
            }
          />
        </Routes>

        {/* Show navbar only when logged in */}
        {isAuthenticated && <NavBar />}
      </div>
    </Router>
  );
}

export default App;
