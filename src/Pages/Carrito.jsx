import CardProductoCarrito from "../components/CardProductoCarrito";
import "../styles/Carrito.css";
import { limpiarCarrito } from "../utils/carritoUtils";

const Carrito = ({ carrito, setCarrito }) => {
  const handleLimpiarCarrito = () => {
    if (window.confirm('¿Estás seguro de que quieres vaciar todo el carrito?')) {
      setCarrito(limpiarCarrito());
    }
  };

  const totalProductos = carrito.reduce((total, item) => total + (item.cantidad || 1), 0);

  return (
    <div className="carrito-container">
      <h1>Mi carrito</h1>
      
      {carrito.length > 0 && (
        <div className="carrito-header">
          <p className="carrito-info">
            Total de productos: {totalProductos} {totalProductos === 1 ? 'producto' : 'productos'}
          </p>
          <button className="btn-limpiar" onClick={handleLimpiarCarrito}>
            Vaciar carrito
          </button>
        </div>
      )}
      
      <section className="productos-grid">
        {carrito.length > 0 ? (
          carrito.map((producto) => (
            <CardProductoCarrito 
              key={producto.id} 
              producto={producto} 
              setCarrito={setCarrito}
              carrito={carrito}
            />
          ))
        ) : (
          <div className="carrito-vacio">
            <p>No tenés ningún elemento en el carrito</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Carrito;
