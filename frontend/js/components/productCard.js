// Tarjeta de producto reutilizable.

import { anadirAlCarrito } from "../cart.js";
import { escapar, euros, ruta, slug } from "../utils.js";
import { icono } from "./icons.js";

function envoltorio({ nombre, porcentaje, imagen_url, origen }) {
  if (imagen_url) {
    return `<img class="producto-foto" src="${escapar(ruta(imagen_url))}" alt="" loading="lazy">`;
  }
  // Sin foto se dibuja la tableta del Figma con el color de su país
  return `
    <div class="tableta" aria-hidden="true">
      <span class="tableta-marca">Cacao Norte · Selección</span>
      ${porcentaje == null ? "" : `<span class="tableta-porcentaje">${escapar(porcentaje)}<small>%</small></span>`}
      <span class="tableta-nombre">${escapar(nombre)}</span>
      <span class="tableta-pais">${escapar(origen?.pais)}</span>
    </div>`;
}

// Si la API no envía los alérgenos no se puede decir que no tenga.
function avisoAlergenos(alergenos) {
  if (!Array.isArray(alergenos)) {
    return `<p class="alergenos alergenos-aviso">${icono("aviso")} Consulta los alérgenos en la tienda</p>`;
  }
  if (alergenos.length === 0) {
    return `<p class="alergenos alergenos-ok">${icono("check")} Sin alérgenos declarados</p>`;
  }
  const nombres = alergenos.map((alergeno) => escapar(alergeno.nombre)).join(", ");
  return `<p class="alergenos alergenos-aviso">${icono("aviso")} Contiene: ${nombres}</p>`;
}

// Recibe un chocolate con su obrador, su origen y sus alérgenos, y devuelve un <article>.
export function crearProductCard(chocolate) {
  const { id, nombre, porcentaje, variedad_cacao, precio, notas_cata, obrador, origen, alergenos } = chocolate;
  const titulo = porcentaje == null ? nombre : `${nombre} ${porcentaje} %`;
  const elaborado = [obrador?.nombre, obrador?.ciudad].filter(Boolean).join(" · ");

  const tarjeta = document.createElement("article");
  tarjeta.className = "producto";
  tarjeta.dataset.origen = slug(origen?.pais);
  tarjeta.innerHTML = `
    <div class="producto-imagen">${envoltorio(chocolate)}</div>
    <div class="producto-datos">
      ${origen ? `<p class="producto-pais">${escapar(origen.pais)}</p>` : ""}
      <h3><a class="stretched-link" href="${ruta("producto.html")}?id=${encodeURIComponent(id)}">${escapar(titulo)}</a></h3>
      ${elaborado ? `<p class="producto-detalle">${escapar(elaborado)}</p>` : ""}
      ${variedad_cacao ? `<p class="producto-detalle">${escapar(variedad_cacao)}</p>` : ""}
      ${notas_cata ? `<p class="producto-notas">${escapar(notas_cata)}</p>` : ""}
      ${avisoAlergenos(alergenos)}
      <div class="producto-compra">
        <span class="producto-precio">${euros(precio)}</span>
        <button class="btn btn-cacao" type="button" aria-label="Añadir ${escapar(titulo)} al carrito">Añadir</button>
      </div>
      <p class="visually-hidden" role="status"></p>
    </div>`;

  tarjeta.querySelector("button").addEventListener("click", () => {
    anadirAlCarrito(id);
    tarjeta.querySelector("[role=status]").textContent = `${titulo} añadido al carrito`;
  });
  return tarjeta;
}
