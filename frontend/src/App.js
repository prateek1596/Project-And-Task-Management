import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Box } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TaskCalendar from "./pages/TaskCalendar";

export default function App() {
  return (
    <Router>
      <Box
        sx={{
          minHeight: "100vh",
          background: "radial-gradient(circle at 20% 20%, #0f2027, #203a43, #2c5364)",
          color: "white",
        }}
      >
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route
              path="/login"
              element={
                <PageWrapper>
                  <Login />
                </PageWrapper>
              }
            />
            <Route
              path="/register"
              element={
                <PageWrapper>
                  <Register />
                </PageWrapper>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PageWrapper>
                  <Dashboard />
                </PageWrapper>
              }
            />
            <Route
              path="/calendar"
              element={
                <PageWrapper>
                  <TaskCalendar />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </Box>
    </Router>
  );
}

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);
