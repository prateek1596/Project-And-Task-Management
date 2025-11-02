import React, { useState } from "react";
import { Container, TextField, Button, Typography, Paper, Box, Link } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:8082/api/auth/register", { name, email, password });
      navigate("/login");
    } catch (error) {
      alert("Registration failed!");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ pt: 10 }}>
      <Paper
        elevation={10}
        sx={{
          p: 4,
          textAlign: "center",
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.05)",
          borderRadius: 3,
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ mb: 3, color: "#00f5ff" }}>
          Register
        </Typography>
        <TextField
          fullWidth
          label="Name"
          variant="outlined"
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          variant="outlined"
          margin="normal"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            background: "linear-gradient(90deg, #00f5ff, #00ff8f)",
            color: "black",
            fontWeight: "bold",
          }}
          onClick={handleRegister}
        >
          Register
        </Button>

        <Box mt={3}>
          <Typography variant="body2">
            Already have an account?{" "}
            <Link
              onClick={() => navigate("/login")}
              sx={{ color: "#00f5ff", cursor: "pointer" }}
            >
              Login
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
