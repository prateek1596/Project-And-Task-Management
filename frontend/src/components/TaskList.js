import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Grid,
  Box,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    load();
    loadProjects();
  }, []);

  function load() {
    axios.get("http://localhost:8082/api/tasks").then((r) => setTasks(r.data));
  }

  function loadProjects() {
    axios.get("http://localhost:8082/api/projects").then((r) => setProjects(r.data));
  }

  function add() {
    if (!title) return;
    const payload = { title, status: "todo" };
    axios
      .post(`http://localhost:8082/api/tasks?projectId=${projectId || ""}`, payload)
      .then(() => {
        setTitle("");
        setProjectId("");
        load();
      });
  }

  function del(id) {
    axios.delete(`http://localhost:8082/api/tasks/${id}`).then(() => load());
  }

  return (
    <Box sx={{ mt: 4 }}>
      {/* ✨ Add Task Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card
          sx={{
            mb: 3,
            p: 3,
            borderRadius: 4,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(0,255,255,0.2)",
            backdropFilter: "blur(12px)",
            color: "white",
            boxShadow: "0 0 20px rgba(0,255,255,0.1)",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ color: "#00e5ff" }}>
              Add a New Task
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Task Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  variant="outlined"
                  sx={{
                    input: { color: "white" },
                    label: { color: "#ccc" },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#00e5ff" },
                      "&:hover fieldset": { borderColor: "#00ffae" },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={5}>
                <TextField
                  select
                  fullWidth
                  label="Select Project"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  variant="outlined"
                  sx={{
                    label: { color: "#ccc" },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#00e5ff" },
                      "&:hover fieldset": { borderColor: "#00ffae" },
                      color: "white",
                    },
                  }}
                >
                  <MenuItem value="">(No project)</MenuItem>
                  {projects.map((p) => (
                    <MenuItem key={p.id} value={p.id}>
                      {p.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={3}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={add}
                  sx={{
                    background: "linear-gradient(90deg, #00e5ff, #00ffae)",
                    color: "#000",
                    fontWeight: "bold",
                    height: "100%",
                    borderRadius: "25px", // 🔹 Added curve
                    boxShadow: "0 0 15px rgba(0,255,174,0.3)", // subtle glow
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 0 25px #00ffae",
                      transform: "translateY(-2px)", // smooth hover effect
                    },
                  }}
                >
                  Add Task
                </Button>

              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* 💠 Task Cards Section */}
      <Grid container spacing={3}>
        {tasks.map((t, i) => (
          <Grid item xs={12} sm={6} key={t.id}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(0,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 0 25px rgba(0,255,255,0.1)",
                  color: "white",
                  "&:hover": {
                    borderColor: "#00ffae",
                    boxShadow: "0 0 30px rgba(0,255,174,0.4)",
                    transform: "translateY(-4px)",
                    transition: "all 0.3s ease",
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" color="#00e5ff">
                    {t.title}
                  </Typography>
                  <Typography variant="body2" color="#ccc" sx={{ mb: 1 }}>
                    Project: {t.project ? t.project.name : "—"}
                  </Typography>

                  <Chip
                    label={t.status.toUpperCase()}
                    sx={{
                      background:
                        t.status === "done"
                          ? "linear-gradient(90deg,#00ffae,#00f5ff)"
                          : "linear-gradient(90deg,#00e5ff,#006aff)",
                      color: "#000",
                      fontWeight: "bold",
                      mb: 1,
                    }}
                  />

                  <Box>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      sx={{
                        mt: 1,
                        borderColor: "#ff1744",
                        color: "#ff1744",
                        "&:hover": {
                          backgroundColor: "rgba(255,23,68,0.1)",
                          boxShadow: "0 0 15px rgba(255,23,68,0.4)",
                        },
                      }}
                      onClick={() => del(t.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
