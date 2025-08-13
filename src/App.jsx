import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { auth } from './firebase.config'; // Ensure this path is correct for your Firebase config
import { onAuthStateChanged } from 'firebase/auth';

import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard"; // ⭐ Import your Dashboard component here
// You'll need to create these components if you want specific content for each service
// import ResumeAnalytics from "./components/ResumeAnalytics";
// import AptitudeTesting from "./components/AptitudeTesting";

import "./App.css";

// ⭐ PrivateRoute component to protect routes that require authentication
function PrivateRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Listen for changes in the authentication state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // Set isAuthenticated to true if a user is logged in, false otherwise
      setIsAuthenticated(!!user);
      setLoading(false); // Authentication state has been checked
    });
    // Clean up the listener when the component unmounts
    return () => unsubscribe();
  }, []); // Run only once on component mount

  // Show a loading indicator while checking authentication status
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontSize: '1.5em', color: '#667eea' }}>
        Loading user data...
      </div>
    );
  }

  // If authenticated, render the children (the protected component, e.g., Dashboard)
  // Otherwise, redirect to the login page
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes that anyone can access */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* ⭐ Protected Dashboard Route */}
          {/* This route uses the PrivateRoute component to ensure only authenticated users can access the Dashboard. */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* ⭐ Optional: Nested routes for specific dashboard services (uncomment and create components as needed) */}
          {/* If you link to /dashboard/resume-analytics from your Dashboard component,
              you would uncomment the following routes and create the corresponding components. */}
          {/* <Route
            path="/dashboard/resume-analytics"
            element={
              <PrivateRoute>
                <ResumeAnalytics />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard/aptitude-testing"
            element={
              <PrivateRoute>
                <AptitudeTesting />
              </PrivateRoute>
            }
          /> */}
          {/* Add more specific dashboard feature routes here, each wrapped in PrivateRoute */}

        </Routes>
      </div>
    </Router>
  );
}

export default App;
