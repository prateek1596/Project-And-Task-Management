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
import { useNavigate } from "react-router-dom";
import ProjectList from "../components/ProjectList";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tab, setTab] = useState(0);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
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
      {/* 🔹 Calendar Button (Top Left) */}
      <Button
        onClick={() => navigate("/calendar")}
        variant="contained"
        sx={{
          position: "absolute",
          top: 20,
          left: 20,
          background: "linear-gradient(90deg, #00e5ff, #007bff)",
          color: "black",
          borderRadius: "25px",
          fontWeight: "bold",
          px: 3,
          "&:hover": {
            background: "linear-gradient(90deg, #007bff, #00e5ff)",
          },
        }}
      >
        📅 Calendar
      </Button>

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

      {/* 🔹 Title */}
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

      {/* 🔹 Card Container */}
      <Paper
        elevation={10}
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.05)",
          borderRadius: 6,
          p: 2,
        }}
      >
        {/* Tabs */}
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

        {/* Animated Tab Content */}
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
