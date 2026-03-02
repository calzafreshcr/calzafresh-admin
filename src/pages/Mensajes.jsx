import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import Navbar from "../components/Navbar";

function Mensajes() {
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    const obtenerMensajes = async () => {
      try {
        const q = query(
          collection(db, "mensajes"),
          orderBy("fecha", "desc")
        );

        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        setMensajes(data);
      } catch (error) {
        console.error("Error al obtener mensajes:", error);
      }
    };

    obtenerMensajes();
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h1>Mensajes de clientes</h1>

        {mensajes.length === 0 ? (
          <p>No hay mensajes aún.</p>
        ) : (
          mensajes.map(msg => (
            <div
              key={msg.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "15px",
              }}
            >
              <p><strong>Nombre:</strong> {msg.nombre}</p>
              <p><strong>Teléfono:</strong> {msg.telefono}</p>
              <p><strong>Mensaje:</strong> {msg.mensaje}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Mensajes;
