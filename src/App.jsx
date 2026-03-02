import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Pedidos from "./pages/Pedidos";
import Mensajes from "./pages/Mensajes";

export default function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "15px 25px",
          background: "#111",
          color: "white",
        }}
      >
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/pedidos" style={styles.link}>Pedidos</Link>
        <Link to="/mensajes" style={styles.link}>Mensajes</Link>
      </nav>

      {/* CONTENIDO */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/mensajes" element={<Mensajes />} />
        </Routes>
      </div>
    </>
  );
}

const styles = {
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
