// Funciones para manejar el carrito con localStorage

export const cargarCarrito = () => {
  try {
    const carritoGuardado = localStorage.getItem('carrito');
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  } catch (error) {
    console.error('Error al cargar el carrito desde localStorage:', error);
    return [];
  }
};

export const guardarCarrito = (carrito) => {
  try {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  } catch (error) {
    console.error('Error al guardar el carrito en localStorage:', error);
  }
};

export const agregarAlCarrito = (carritoActual, producto) => {
  // Verificar si el producto ya existe en el carrito
  const productoExistente = carritoActual.find(item => item.id === producto.id);
  
  if (productoExistente) {
    // Si ya existe, aumentar la cantidad
    return carritoActual.map(item => 
      item.id === producto.id 
        ? { ...item, cantidad: (item.cantidad || 1) + 1 }
        : item
    );
  } else {
    // Si no existe, agregarlo con cantidad 1
    return [...carritoActual, { ...producto, cantidad: 1 }];
  }
};

export const eliminarDelCarrito = (carritoActual, id) => {
  return carritoActual.filter(item => item.id !== id);
};

export const limpiarCarrito = () => {
  localStorage.removeItem('carrito');
  return [];
};
