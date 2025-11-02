import React, { useState } from "react";
import {
  Container,
  Tabs,
  Tab,
  Paper,
  Typography,
  Box,
  Button,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import ProjectList from "../components/ProjectList";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tab, setTab] = useState(0);

  const handleLogout = () => {
    // Clear local storage (token, user data, etc.)
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <Container
      maxWidth="md"
      sx={{
        textAlign: "center",
        pt: 5,
        position: "relative",
      }}
    >
      {/* 🔹 Logout Button (Top Right) */}
      <Button
        onClick={handleLogout}
        variant="contained"
        sx={{
          position: "absolute",
          top: 20,
          right: 20,
          background: "linear-gradient(90deg, #00f5ff, #00ff8f)",
          color: "black",
          borderRadius: "25px",
          fontWeight: "bold",
          px: 3,
          "&:hover": {
            background: "linear-gradient(90deg, #00ff8f, #00f5ff)",
          },
        }}
      >
        Logout
      </Button>

      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        sx={{
          background: "linear-gradient(90deg, #00f5ff, #00ff8f)",
          backgroundClip: "text",
          color: "transparent",
          textShadow: "0 0 15px rgba(0,255,255,0.4)",
        }}
      >
        Project & Task Dashboard
      </Typography>

      <Paper
        elevation={10}
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.05)",
          borderRadius: 6,
          p: 2,
        }}
      >
        {/* 🔹 Tabs with Curved Style */}
        <Box
          sx={{
            borderRadius: "25px",
            overflow: "hidden",
            background: "rgba(0,0,0,0.2)",
            display: "inline-block",
            px: 1,
            mb: 2,
          }}
        >
          <Tabs
            value={tab}
            onChange={(e, val) => setTab(val)}
            textColor="inherit"
            TabIndicatorProps={{
              style: {
                background: "linear-gradient(90deg, #00f5ff, #00ff8f)",
                height: "4px",
                borderRadius: "10px",
              },
            }}
            centered
          >
            <Tab
              label="Projects"
              sx={{
                fontWeight: "bold",
                color: "white",
                borderRadius: "25px",
                textTransform: "none",
                "&.Mui-selected": {
                  background: "linear-gradient(90deg, #00f5ff, #00ff8f)",
                  color: "black",
                },
                mx: 1,
                px: 3,
              }}
            />
            <Tab
              label="Tasks"
              sx={{
                fontWeight: "bold",
                color: "white",
                borderRadius: "25px",
                textTransform: "none",
                "&.Mui-selected": {
                  background: "linear-gradient(90deg, #00ff8f, #00f5ff)",
                  color: "black",
                },
                mx: 1,
                px: 3,
              }}
            />
          </Tabs>
        </Box>

        <AnimatePresence mode="wait">
          {tab === 0 && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectList />
            </motion.div>
          )}
          {tab === 1 && (
            <motion.div
              key="tasks"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <TaskList />
            </motion.div>
          )}
        </AnimatePresence>
      </Paper>
    </Container>
  );
}
