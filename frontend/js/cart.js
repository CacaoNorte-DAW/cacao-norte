// Carrito guardado en localStorage.
// Solo guarda id y cantidad: el nombre y el precio se piden siempre a la API.

const CLAVE = "cacaonorte.carrito";

export function obtenerCarrito() {
  try {
    const lineas = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(lineas) ? lineas : [];
  } catch {
    return [];
  }
}

export function anadirAlCarrito(id, cantidad = 1) {
  const lineas = obtenerCarrito();
  const existente = lineas.find((linea) => linea.id === id);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    lineas.push({ id, cantidad });
  }
  localStorage.setItem(CLAVE, JSON.stringify(lineas));
  // La cabecera escucha este evento para actualizar el contador
  document.dispatchEvent(new CustomEvent("carrito:cambio"));
}

export function contarUnidades() {
  return obtenerCarrito().reduce((total, linea) => total + linea.cantidad, 0);
}
