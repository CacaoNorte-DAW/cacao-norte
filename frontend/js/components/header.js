// Cabecera común a todas las páginas.

import { contarUnidades } from "../cart.js";
import { ruta } from "../utils.js";
import { icono, logo } from "./icons.js";

const ENLACES = [
  { texto: "Catálogo", pagina: "catalogo.html" },
  { texto: "Club", pagina: "club.html" },
  { texto: "Catas y talleres", pagina: "catas.html" },
];

function enlaceMenu({ texto, pagina }) {
  const esActual = location.pathname === new URL(ruta(pagina)).pathname;
  return `
    <li class="nav-item">
      <a class="nav-link" href="${ruta(pagina)}" ${esActual ? 'aria-current="page"' : ""}>${texto}</a>
    </li>`;
}

function actualizarContador(header) {
  const unidades = contarUnidades();
  const contador = header.querySelector(".cabecera-contador");
  contador.textContent = unidades;
  contador.hidden = unidades === 0;
  header
    .querySelector(".cabecera-carrito")
    .setAttribute("aria-label", `Carrito, ${unidades} ${unidades === 1 ? "producto" : "productos"}`);
}

export function montarHeader() {
  const header = document.getElementById("header");
  header.className = "cabecera";
  header.innerHTML = `
    <a class="visually-hidden-focusable" href="#main">Saltar al contenido</a>

    <div class="cabecera-aviso">
      <div class="cabecera-ancho">
        <span>${icono("envio")} Envío gratis<span class="d-none d-md-inline"> a la península</span> desde 40 €<span class="d-none d-md-inline"> · Embalaje isotérmico en verano</span></span>
        <span class="d-none d-lg-inline"><a href="tel:+34925000000">925 000 000</a> · <a href="mailto:hola@cacaonorte.es">hola@cacaonorte.es</a></span>
      </div>
    </div>

    <nav class="navbar navbar-expand-lg" aria-label="Principal">
      <div class="cabecera-ancho">
        <a class="logo" href="${ruta("index.html")}" aria-label="Cacao Norte, inicio">${logo()}</a>

        <div class="cabecera-acciones order-lg-2">
          <a class="cabecera-icono d-none d-sm-inline-flex" href="${ruta("catalogo.html")}" aria-label="Buscar en el catálogo">${icono("buscar")}</a>
          <a class="cabecera-icono" href="${ruta("login.html")}" aria-label="Iniciar sesión">${icono("usuario")}<span class="d-none d-xl-inline">Iniciar sesión</span></a>
          <a class="btn btn-cacao d-none d-lg-inline-block" href="${ruta("registro.html")}">Registrarse</a>
          <a class="cabecera-icono cabecera-carrito" href="${ruta("carrito.html")}">${icono("bolsa")}<span class="cabecera-contador" aria-hidden="true"></span></a>
          <button class="cabecera-menu d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Menú">${icono("menu")}</button>
        </div>

        <div class="collapse navbar-collapse order-lg-1" id="menu">
          <ul class="navbar-nav mx-lg-auto">
            ${ENLACES.map(enlaceMenu).join("")}
            <li class="nav-item"><a class="nav-link" href="#contacto">Contacto</a></li>
            <li class="nav-item d-lg-none"><a class="nav-link" href="${ruta("registro.html")}">Registrarse</a></li>
          </ul>
        </div>
      </div>
    </nav>`;

  actualizarContador(header);
  document.addEventListener("carrito:cambio", () => actualizarContador(header));
  // "storage" avisa cuando el carrito cambia en otra pestaña
  window.addEventListener("storage", () => actualizarContador(header));
}
