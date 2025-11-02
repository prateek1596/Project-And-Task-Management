import React, { useState } from "react";
import { Container, TextField, Button, Typography, Paper, Box, Link } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await axios.post("http://localhost:8082/api/auth/login", { email, password });
      navigate("/dashboard");
    } catch (error) {
      alert("Invalid credentials!");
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
          Login
        </Typography>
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
          onClick={handleLogin}
        >
          Login
        </Button>

        <Box mt={3}>
          <Typography variant="body2">
            Don’t have an account?{" "}
            <Link
              onClick={() => navigate("/register")}
              sx={{ color: "#00f5ff", cursor: "pointer" }}
            >
              Register
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
