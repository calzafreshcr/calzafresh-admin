// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">CalzaFresh Admin</h2>

      <ul className="nav-links">
        <li><Link to="/home">Inicio</Link></li>
        <li><Link to="/pedidos">Pedidos</Link></li>
        <li><Link to="/mensajes">Mensajes</Link></li>
        <li><Link to="/">Salir</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
