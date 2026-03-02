import { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Pedidos() {
  const [pedidos, setPedidos] = useState([]);

  const obtenerPedidos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "pedidos"));
      const pedidosArray = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPedidos(pedidosArray);
    } catch (error) {
      console.error("Error al obtener pedidos:", error);
    }
  };

  useEffect(() => {
    obtenerPedidos();
  }, []);

  const cambiarEstado = async (id, nuevoEstado) => {
    try {
      const pedidoRef = doc(db, "pedidos", id);
      await updateDoc(pedidoRef, {
        estado: nuevoEstado,
      });

      // refrescar lista luego del cambio
      obtenerPedidos();
    } catch (error) {
      console.error("Error al cambiar estado:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Pedidos</h2>

      {pedidos.length === 0 ? (
        <p>No hay pedidos aún.</p>
      ) : (
        pedidos.map(pedido => (
          <div
            key={pedido.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <p><strong>Cliente:</strong> {pedido.nombre}</p>
            <p><strong>Teléfono:</strong> {pedido.telefono}</p>
            <p><strong>Dirección:</strong> {pedido.ubicacion || "No especificada"}</p>
            <p><strong>Estado:</strong> {pedido.estado}</p>

            <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
              <button onClick={() => cambiarEstado(pedido.id, "pendiente")}>
                Pendiente
              </button>

              <button onClick={() => cambiarEstado(pedido.id, "en proceso")}>
                En proceso
              </button>

              <button onClick={() => cambiarEstado(pedido.id, "entregado")}>
                Entregado
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Pedidos;
