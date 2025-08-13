import { Link } from "react-router-dom";
import "../styles/CardProducto.css";
import { agregarAlCarrito } from "../utils/carritoUtils";

const CardProducto = ({ producto, setCarrito, carrito }) => {

  const handleAgregarAlCarrito = () => {
    const nuevoCarrito = agregarAlCarrito(carrito, producto);
    setCarrito(nuevoCarrito);
    
    // Mostrar mensaje apropiado
    const productoExistente = carrito.find(item => item.id === producto.id);
    if (productoExistente) {
      alert(`Se aumentó la cantidad de "${producto.title}" en el carrito`);
    } else {
      alert(`"${producto.title}" se agregó correctamente al carrito`);
    }
  };

  return (
    <div className="product-card">
      <img src={producto.thumbnail} alt={producto.title} />
      <h3>{producto.title}</h3>
      <p>${producto.price}</p>
      <div className="buttons-container">
        <Link to={`/productoDetalle/${producto.id}`} className="btn">Ver más</Link>
        <button className="btn" onClick={handleAgregarAlCarrito}>Agregar al carrito</button>
      </div>
    </div>
  );
};

export default CardProducto;