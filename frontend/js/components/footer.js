// Pie común a todas las páginas.

import { ruta } from "../utils.js";
import { icono, logo } from "./icons.js";

// Los enlaces sin "pagina" se muestran como texto hasta que exista su página.
const COLUMNAS = [
  {
    id: "comprar",
    titulo: "Comprar",
    enlaces: [
      { texto: "Catálogo", pagina: "catalogo.html" },
      { texto: "Club de suscripción", pagina: "club.html" },
      { texto: "Catas y talleres", pagina: "catas.html" },
      { texto: "Tarjeta regalo" },
    ],
  },
  {
    id: "empresa",
    titulo: "Cacao Norte",
    enlaces: [
      { texto: "Nosotros" },
      { texto: "Nuestros obradores" },
      { texto: "Hostelería (B2B)" },
      { texto: "Preguntas frecuentes" },
    ],
  },
];

const LEGALES = [
  { texto: "Aviso legal" },
  { texto: "Política de privacidad" },
  { texto: "Cookies" },
  { texto: "Envíos y devoluciones" },
];

function enlace({ texto, pagina }) {
  return `<li>${pagina ? `<a href="${ruta(pagina)}">${texto}</a>` : texto}</li>`;
}

// En móvil cada columna se pliega; desde lg está siempre abierta.
function columna(id, titulo, contenido) {
  return `
    <div class="col-lg pie-columna" id="${id}">
      <h2 class="pie-titulo">
        <button class="d-lg-none collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pie-${id}" aria-controls="pie-${id}" aria-expanded="false">${titulo}</button>
        <span class="d-none d-lg-inline">${titulo}</span>
      </h2>
      <ul class="pie-lista collapse d-lg-grid" id="pie-${id}">${contenido}</ul>
    </div>`;
}

export function montarFooter() {
  const footer = document.getElementById("footer");
  footer.className = "pie";
  footer.innerHTML = `
    <div class="cenefa"></div>
    <div class="container pie-contenido">
      <div class="row gx-lg-5">
        <div class="col-lg-4 pie-marca">
          <a class="logo" href="${ruta("index.html")}" aria-label="Cacao Norte, inicio">${logo()}</a>
          <p class="d-none d-lg-block">Chocolate de especialidad «bean to bar» seleccionado de pequeños obradores. Chocolatería, tienda, club y catas en Toledo.</p>
        </div>
        ${COLUMNAS.map(({ id, titulo, enlaces }) => columna(id, titulo, enlaces.map(enlace).join(""))).join("")}
        ${columna("contacto", "Contacto", `
          <li>${icono("ubicacion")} Calle de la Plata 14, 45001 Toledo</li>
          <li>${icono("telefono")} <a href="tel:+34925000000">925 000 000</a></li>
          <li>${icono("correo")} <a href="mailto:hola@cacaonorte.es">hola@cacaonorte.es</a></li>
          <li>${icono("reloj")} Mar a dom · 10:00–14:00 y 17:00–21:00</li>`)}
      </div>
      <div class="pie-legal">
        <p>© 2026 Cacao Norte S.L. · Empresa ficticia · Proyecto Intermodular 2.º DAW</p>
        <ul>${LEGALES.map(enlace).join("")}</ul>
      </div>
    </div>`;
}
