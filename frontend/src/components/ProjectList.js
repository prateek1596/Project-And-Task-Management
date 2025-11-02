import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    load();
  }, []);

  function load() {
    axios.get("http://localhost:8082/api/projects").then((r) => setProjects(r.data));
  }

  function add() {
    if (!name) return;
    axios
      .post("http://localhost:8082/api/projects", { name, description: desc })
      .then(() => {
        setName("");
        setDesc("");
        load();
      });
  }

  function del(id) {
    axios.delete(`http://localhost:8082/api/projects/${id}`).then(() => load());
  }

  return (
    <Box sx={{ mt: 5, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          width: "80%",
          maxWidth: "900px",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "22px",
          border: "1px solid rgba(0,255,255,0.2)",
          boxShadow: "0 0 30px rgba(0,255,255,0.08)",
          backdropFilter: "blur(14px)",
          padding: "2rem",
        }}
      >
        {/* Input Section */}
        <Grid
          container
          spacing={2}
          justifyContent="center"
          alignItems="center"
          sx={{ mb: 3 }}
        >
          <Grid item xs={12} sm={5}>
            <TextField
              fullWidth
              label="Project Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "14px",
                  "& fieldset": { borderColor: "#00e5ff" },
                  "&:hover fieldset": { borderColor: "#00ffae" },
                },
                input: { color: "white" },
                label: { color: "#ccc" },
              }}
            />
          </Grid>

          <Grid item xs={12} sm={5}>
            <TextField
              fullWidth
              label="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "14px",
                  "& fieldset": { borderColor: "#00e5ff" },
                  "&:hover fieldset": { borderColor: "#00ffae" },
                },
                input: { color: "white" },
                label: { color: "#ccc" },
              }}
            />
          </Grid>

          <Grid
            item
            xs={12}
            sm={2}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Button
              variant="contained"
              onClick={add}
              sx={{
                width: "100%",
                py: 1.5,
                fontSize: "16px",
                fontWeight: "bold",
                borderRadius: "14px",
                background: "linear-gradient(90deg, #00e5ff, #00ffae)",
                color: "#000",
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow: "0 0 20px #00ffae",
                  transform: "scale(1.05)",
                },
              }}
            >
              ADD
            </Button>
          </Grid>
        </Grid>

        {/* Project List */}
        <Box sx={{ mt: 2 }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card
                sx={{
                  mt: 2,
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(0,255,255,0.25)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 0 25px rgba(0,255,174,0.08)",
                  color: "white",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: "#00ffae",
                    boxShadow: "0 0 35px rgba(0,255,174,0.35)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{ color: "#00e5ff", fontWeight: "bold", mb: 0.5 }}
                  >
                    {p.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#ccc", mb: 1 }}>
                    {p.description || "No description"}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => del(p.id)}
                    sx={{
                      borderColor: "#ff1744",
                      color: "#ff1744",
                      fontWeight: "bold",
                      borderRadius: "10px",
                      px: 2,
                      "&:hover": {
                        backgroundColor: "rgba(255,23,68,0.1)",
                        boxShadow: "0 0 15px rgba(255,23,68,0.4)",
                      },
                    }}
                  >
                    DELETE
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </motion.div>
    </Box>
  );
}
