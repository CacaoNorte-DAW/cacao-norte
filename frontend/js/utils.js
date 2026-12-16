// Funciones pequeñas que usan varios archivos.

const RAIZ = new URL("../", import.meta.url);

// Ruta a un archivo de frontend/ que funciona igual desde la raíz y desde admin/.
export function ruta(archivo) {
  return new URL(archivo, RAIZ).href;
}

// Evita XSS: todo dato que venga de la API o del usuario pasa por aquí antes de ir al HTML.
export function escapar(texto) {
  const entidades = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(texto ?? "").replace(/[&<>"']/g, (caracter) => entidades[caracter]);
}

const formatoEuros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

export function euros(importe) {
  return formatoEuros.format(importe);
}

// "República Dominicana" -> "republica-dominicana"
export function slug(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-");
}
