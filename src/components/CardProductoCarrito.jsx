import "../styles/CardProductoCarrito.css";
import { eliminarDelCarrito } from "../utils/carritoUtils";

const CardProductoCarrito = ({ producto, setCarrito, carrito }) => {
  const handleEliminarDelCarrito = (id) => {
    const nuevoCarrito = eliminarDelCarrito(carrito, id);
    setCarrito(nuevoCarrito);
  };

  return (
    <div className="product-card-carrito">
      <div className="product-image">
        <img src={producto.thumbnail} alt={producto.title} />
      </div>
      <div className="product-info">
        <h3>{producto.title}</h3>
        <p className="price">${producto.price}</p>
        <p className="description">{producto.description}</p>
        {producto.cantidad && producto.cantidad > 1 && (
          <p className="cantidad">Cantidad: {producto.cantidad}</p>
        )}
      </div>
      <button 
        className="btn-eliminar" 
        onClick={() => handleEliminarDelCarrito(producto.id)}
        aria-label="Eliminar producto del carrito"
      >
        ✕
      </button>
    </div>
  );
};

export default CardProductoCarrito;
