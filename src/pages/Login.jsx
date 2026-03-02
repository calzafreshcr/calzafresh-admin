// src/pages/Login.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Más adelante aquí conectaremos Firebase Auth.
    // Por ahora simulamos un login exitoso:
    if (email.trim() !== "" && password.trim() !== "") {
      navigate("/home");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>CalzaFresh Admin</h1>

      <form onSubmit={handleLogin} style={styles.form}>
        <input
          style={styles.input}
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} type="submit">
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f3f3",
    padding: "20px"
  },
  title: {
    marginBottom: "30px",
    fontSize: "2rem",
    fontWeight: "bold",
  },
  form: {
    width: "100%",
    maxWidth: "350px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    background: "white",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem"
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    background: "#0077ff",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold"
  }
};

export default Login;

